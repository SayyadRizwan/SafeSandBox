import test from 'node:test'
import assert from 'node:assert/strict'
import { fetchCommunityInsights, getApiBaseUrl, submitAnonymousAttempt } from './apiClient.js'
import { createHandler } from '../../../backend/src/handler.mjs'
import { createInMemoryStore } from '../../../backend/src/store.mjs'

test('apiClient skips network calls and signals local fallback when baseUrl is empty', async () => {
  let called = false
  const fetchImpl = async () => {
    called = true
    throw new Error('Should not be called')
  }

  assert.equal(getApiBaseUrl(''), '')
  assert.equal(getApiBaseUrl('https://api.example.com///'), 'https://api.example.com')

  const submitRes = await submitAnonymousAttempt(
    { scenarioId: 'kyc', language: 'en', answers: [{ questionId: 'message', optionId: 'check' }] },
    { baseUrl: '', fetchImpl },
  )
  assert.equal(submitRes.enabled, false)
  assert.equal(submitRes.fallback, true)

  const insightsRes = await fetchCommunityInsights({ baseUrl: '', fetchImpl })
  assert.equal(insightsRes.enabled, false)
  assert.equal(insightsRes.fallback, true)
  assert.equal(called, false)
})

test('frontend apiClient integrates end-to-end with Lambda handler and strips extra fields', async () => {
  const handler = createHandler(createInMemoryStore())
  const fetchImpl = async (url, init = {}) => {
    const parsedUrl = new URL(url)
    const lambdaRes = await handler({
      requestContext: { http: { method: init.method || 'GET' } },
      rawPath: parsedUrl.pathname,
      body: init.body,
    })
    return {
      ok: lambdaRes.statusCode >= 200 && lambdaRes.statusCode < 300,
      status: lambdaRes.statusCode,
      async text() {
        return lambdaRes.body
      },
    }
  }

  const submitRes = await submitAnonymousAttempt(
    {
      scenarioId: 'cashback',
      language: 'hi',
      otp: 'should-be-stripped',
      answers: [
        { questionId: 'reward', optionId: 'check-app' },
        { questionId: 'official-offer', optionId: 'leave-offer' },
      ],
    },
    { baseUrl: 'https://api.safesandbox.local', fetchImpl },
  )

  assert.equal(submitRes.enabled, true)
  assert.equal(submitRes.ok, true)
  assert.equal(submitRes.fallback, false)
  assert.equal(submitRes.attempt.score, 100)
  assert.equal(submitRes.insights.totalAttempts, 1)

  const insightsRes = await fetchCommunityInsights({
    baseUrl: 'https://api.safesandbox.local',
    fetchImpl,
  })
  assert.equal(insightsRes.ok, true)
  assert.equal(insightsRes.insights.averageScore, 100)
  assert.equal(insightsRes.insights.byScenario[0].scenarioId, 'cashback')
})

test('apiClient falls back gracefully when backend is unreachable or returns 500', async () => {
  const offlineFetch = async () => {
    throw new Error('Network offline')
  }

  const offlineSubmit = await submitAnonymousAttempt(
    {
      scenarioId: 'kyc',
      language: 'en',
      answers: [
        { questionId: 'message', optionId: 'check' },
        { questionId: 'official-check', optionId: 'stay-official' },
      ],
    },
    { baseUrl: 'https://api.safesandbox.local', fetchImpl: offlineFetch },
  )
  assert.equal(offlineSubmit.enabled, true)
  assert.equal(offlineSubmit.ok, false)
  assert.equal(offlineSubmit.fallback, true)

  const serverErrorFetch = async () => ({
    ok: false,
    status: 500,
    async text() {
      return JSON.stringify({ error: 'Server busy' })
    },
  })
  const errInsights = await fetchCommunityInsights({
    baseUrl: 'https://api.safesandbox.local',
    fetchImpl: serverErrorFetch,
  })
  assert.equal(errInsights.enabled, true)
  assert.equal(errInsights.ok, false)
  assert.equal(errInsights.fallback, true)
  assert.equal(errInsights.insights, null)
})
