import test from 'node:test'
import assert from 'node:assert/strict'
import { scenarios } from '../../src/features/learning/data/scamScenarios.js'
import { SCENARIO_CATALOG } from '../src/scenariosCatalog.mjs'
import { validateAttemptPayload } from '../src/validation.mjs'
import { scoreAttempt } from '../src/scoring.mjs'
import { createDynamoStore, createInMemoryStore } from '../src/store.mjs'
import { createHandler } from '../src/handler.mjs'

test('server SCENARIO_CATALOG matches frontend scamScenarios graph exactly', () => {
  assert.equal(Object.keys(SCENARIO_CATALOG).length, scenarios.length)
  for (const scenario of scenarios) {
    const serverEntry = SCENARIO_CATALOG[scenario.id]
    assert.ok(serverEntry, `Missing scenario ${scenario.id} in server catalog`)
    assert.equal(serverEntry.startQuestion, scenario.startQuestion)
    assert.deepEqual(Object.keys(serverEntry.questions).sort(), Object.keys(scenario.questions).sort())
    for (const [qId, q] of Object.entries(scenario.questions)) {
      const serverOptions = serverEntry.questions[qId]
      assert.equal(Object.keys(serverOptions).length, q.options.length)
      for (const opt of q.options) {
        assert.deepEqual(serverOptions[opt.id], { safe: opt.safe, next: opt.next })
      }
    }
  }
})

test('validateAttemptPayload accepts valid complete EN and HI paths', () => {
  const validEn = validateAttemptPayload({
    scenarioId: 'kyc',
    language: 'en',
    answers: [
      { questionId: 'message', optionId: 'check' },
      { questionId: 'official-check', optionId: 'stay-official' },
    ],
  })
  assert.equal(validEn.valid, true)

  const validHiCare = validateAttemptPayload({
    scenarioId: 'utility-warning',
    language: 'hi',
    answers: [
      { questionId: 'bill-message', optionId: 'pay-caller' },
      { questionId: 'payment-link', optionId: 'close-link' },
    ],
  })
  assert.equal(validHiCare.valid, true)
})

test('validateAttemptPayload rejects sensitive fields, spoofed fields, and invalid paths', () => {
  const withOtp = validateAttemptPayload({
    scenarioId: 'kyc',
    language: 'en',
    otp: '123456',
    answers: [
      { questionId: 'message', optionId: 'check' },
      { questionId: 'official-check', optionId: 'stay-official' },
    ],
  })
  assert.equal(withOtp.valid, false)

  const withClientScore = validateAttemptPayload({
    scenarioId: 'kyc',
    language: 'en',
    score: 100,
    answers: [
      { questionId: 'message', optionId: 'check' },
      { questionId: 'official-check', optionId: 'stay-official' },
    ],
  })
  assert.equal(withClientScore.valid, false)

  const incomplete = validateAttemptPayload({
    scenarioId: 'kyc',
    language: 'en',
    answers: [{ questionId: 'message', optionId: 'check' }],
  })
  assert.equal(incomplete.valid, false)

  const wrongBranch = validateAttemptPayload({
    scenarioId: 'kyc',
    language: 'en',
    answers: [
      { questionId: 'message', optionId: 'tap' },
      { questionId: 'official-check', optionId: 'stay-official' },
    ],
  })
  assert.equal(wrongBranch.valid, false)
})

test('scoreAttempt computes authoritative scores on the server', () => {
  const perfect = scoreAttempt({
    scenarioId: 'collect',
    language: 'hi',
    answers: [
      { questionId: 'request', optionId: 'decline' },
      { questionId: 'declined-request', optionId: 'keep-declined' },
    ],
  })
  assert.equal(perfect.questionsAnswered, 2)
  assert.equal(perfect.correct, 2)
  assert.equal(perfect.mistakes, 0)
  assert.equal(perfect.score, 100)
  assert.equal(perfect.perfect, true)

  const partial = scoreAttempt({
    scenarioId: 'collect',
    language: 'en',
    answers: [
      { questionId: 'request', optionId: 'approve' },
      { questionId: 'pin-screen', optionId: 'cancel' },
    ],
  })
  assert.equal(partial.questionsAnswered, 2)
  assert.equal(partial.correct, 1)
  assert.equal(partial.mistakes, 1)
  assert.equal(partial.score, 50)
  assert.equal(partial.perfect, false)
})

test('createDynamoStore issues atomic Put/Update/Get/Query commands with TTL and zero PII', async () => {
  const sent = []
  class FakeCommand {
    constructor(type, input) {
      this.type = type
      this.input = input
    }
  }
  const docClient = {
    async send(cmd) {
      sent.push(cmd)
      if (cmd.type === 'Get') {
        return {
          Item: {
            pk: 'AGGREGATE#GLOBAL',
            sk: 'SUMMARY',
            totalAttempts: 1,
            totalQuestions: 2,
            totalCorrect: 2,
            totalMistakes: 0,
            perfectRuns: 1,
            languageEn: 1,
            languageHi: 0,
            updatedAt: '2026-12-19T12:00:00.000Z',
          },
        }
      }
      if (cmd.type === 'Query') {
        return {
          Items: [
            {
              pk: 'AGGREGATE#SCENARIO',
              sk: 'SCENARIO#kyc',
              scenarioId: 'kyc',
              attempts: 1,
              questions: 2,
              correct: 2,
              perfectRuns: 1,
            },
          ],
        }
      }
      return {}
    },
  }

  const store = await createDynamoStore({
    tableName: 'safesandbox-test-data',
    docClient,
    commands: {
      GetCommand: class extends FakeCommand { constructor(input) { super('Get', input) } },
      PutCommand: class extends FakeCommand { constructor(input) { super('Put', input) } },
      QueryCommand: class extends FakeCommand { constructor(input) { super('Query', input) } },
      UpdateCommand: class extends FakeCommand { constructor(input) { super('Update', input) } },
    },
  })

  const insights = await store.recordAttempt({
    scenarioId: 'kyc',
    language: 'en',
    questionsAnswered: 2,
    correct: 2,
    mistakes: 0,
    score: 100,
    perfect: true,
  })

  const putCmd = sent.find((c) => c.type === 'Put')
  assert.ok(putCmd)
  assert.ok(putCmd.input.Item.expiresAt > Math.floor(Date.now() / 1000))
  assert.equal(putCmd.input.Item.scenarioId, 'kyc')
  assert.equal(sent.filter((c) => c.type === 'Update').length, 2)
  assert.equal(insights.totalAttempts, 1)
  assert.equal(insights.averageScore, 100)
  assert.equal(insights.byScenario[0].scenarioId, 'kyc')
})

test('Lambda handler routes /health, /attempts, /insights, OPTIONS, and errors', async () => {
  const store = createInMemoryStore()
  const handler = createHandler(store, { allowedOrigin: 'https://example.amplifyapp.com' })

  const preflight = await handler({ requestContext: { http: { method: 'OPTIONS' } }, rawPath: '/attempts' })
  assert.equal(preflight.statusCode, 204)
  assert.equal(preflight.headers['Access-Control-Allow-Origin'], 'https://example.amplifyapp.com')

  const health = await handler({ requestContext: { http: { method: 'GET' } }, rawPath: '/health' })
  assert.equal(health.statusCode, 200)
  assert.equal(JSON.parse(health.body).ok, true)

  const badAttempt = await handler({
    requestContext: { http: { method: 'POST' } },
    rawPath: '/attempts',
    body: JSON.stringify({ scenarioId: 'kyc', language: 'en', upiPin: '1234', answers: [] }),
  })
  assert.equal(badAttempt.statusCode, 400)

  const goodAttempt = await handler({
    requestContext: { http: { method: 'POST' } },
    rawPath: '/attempts',
    body: JSON.stringify({
      scenarioId: 'kyc',
      language: 'hi',
      answers: [
        { questionId: 'message', optionId: 'tap' },
        { questionId: 'link-warning', optionId: 'close-call' },
      ],
    }),
  })
  assert.equal(goodAttempt.statusCode, 201)
  const created = JSON.parse(goodAttempt.body)
  assert.equal(created.accepted, true)
  assert.equal(created.attempt.score, 50)
  assert.equal(created.insights.totalAttempts, 1)
  assert.equal(created.insights.languageBreakdown.hi, 1)

  const insightsRes = await handler({ requestContext: { http: { method: 'GET' } }, rawPath: '/insights' })
  assert.equal(insightsRes.statusCode, 200)
  assert.equal(JSON.parse(insightsRes.body).insights.byScenario[0].averageScore, 50)

  const notFound = await handler({ requestContext: { http: { method: 'GET' } }, rawPath: '/nope' })
  assert.equal(notFound.statusCode, 404)
})
