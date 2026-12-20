import { randomUUID } from 'node:crypto'

const ATTEMPT_TTL_DAYS = 30

function buildEmptyInsights() {
  return {
    totalAttempts: 0,
    totalQuestions: 0,
    totalCorrect: 0,
    totalMistakes: 0,
    averageScore: 0,
    perfectRuns: 0,
    perfectRate: 0,
    languageBreakdown: { en: 0, hi: 0 },
    byScenario: [],
    updatedAt: null,
  }
}

function formatInsights(globalItem, scenarioItems) {
  if (!globalItem) return buildEmptyInsights()

  const totalAttempts = Number(globalItem.totalAttempts || 0)
  const totalQuestions = Number(globalItem.totalQuestions || 0)
  const totalCorrect = Number(globalItem.totalCorrect || 0)
  const totalMistakes = Number(globalItem.totalMistakes || 0)
  const perfectRuns = Number(globalItem.perfectRuns || 0)

  const byScenario = (scenarioItems || [])
    .map((row) => {
      const attempts = Number(row.attempts || 0)
      const questions = Number(row.questions || 0)
      const correct = Number(row.correct || 0)
      const rowPerfect = Number(row.perfectRuns || 0)
      return {
        scenarioId: row.scenarioId || String(row.sk || '').replace(/^SCENARIO#/, ''),
        attempts,
        averageScore: questions ? Math.round((correct / questions) * 100) : 0,
        perfectRate: attempts ? Math.round((rowPerfect / attempts) * 100) : 0,
      }
    })
    .sort((a, b) => b.attempts - a.attempts || a.scenarioId.localeCompare(b.scenarioId))

  return {
    totalAttempts,
    totalQuestions,
    totalCorrect,
    totalMistakes,
    averageScore: totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0,
    perfectRuns,
    perfectRate: totalAttempts ? Math.round((perfectRuns / totalAttempts) * 100) : 0,
    languageBreakdown: {
      en: Number(globalItem.languageEn || 0),
      hi: Number(globalItem.languageHi || 0),
    },
    byScenario,
    updatedAt: globalItem.updatedAt || null,
  }
}

export function createInMemoryStore() {
  let globalSummary = null
  const scenarioMap = new Map()
  const attempts = []

  return {
    kind: 'memory',
    async recordAttempt(scored) {
      const now = new Date().toISOString()
      const isEn = scored.language === 'en' ? 1 : 0
      const isHi = scored.language === 'hi' ? 1 : 0
      const perfectInc = scored.perfect ? 1 : 0

      attempts.push({
        pk: `ATTEMPT#${now.slice(0, 10)}`,
        sk: `${now}#${randomUUID()}`,
        scenarioId: scored.scenarioId,
        language: scored.language,
        questionsAnswered: scored.questionsAnswered,
        correct: scored.correct,
        mistakes: scored.mistakes,
        score: scored.score,
        perfect: scored.perfect,
        createdAt: now,
      })

      globalSummary = {
        pk: 'AGGREGATE#GLOBAL',
        sk: 'SUMMARY',
        totalAttempts: (globalSummary?.totalAttempts || 0) + 1,
        totalQuestions: (globalSummary?.totalQuestions || 0) + scored.questionsAnswered,
        totalCorrect: (globalSummary?.totalCorrect || 0) + scored.correct,
        totalMistakes: (globalSummary?.totalMistakes || 0) + scored.mistakes,
        perfectRuns: (globalSummary?.perfectRuns || 0) + perfectInc,
        languageEn: (globalSummary?.languageEn || 0) + isEn,
        languageHi: (globalSummary?.languageHi || 0) + isHi,
        updatedAt: now,
      }

      const prevScen = scenarioMap.get(scored.scenarioId)
      scenarioMap.set(scored.scenarioId, {
        pk: 'AGGREGATE#SCENARIO',
        sk: `SCENARIO#${scored.scenarioId}`,
        scenarioId: scored.scenarioId,
        attempts: (prevScen?.attempts || 0) + 1,
        questions: (prevScen?.questions || 0) + scored.questionsAnswered,
        correct: (prevScen?.correct || 0) + scored.correct,
        mistakes: (prevScen?.mistakes || 0) + scored.mistakes,
        perfectRuns: (prevScen?.perfectRuns || 0) + perfectInc,
        updatedAt: now,
      })

      return formatInsights(globalSummary, Array.from(scenarioMap.values()))
    },

    async getInsights() {
      return formatInsights(globalSummary, Array.from(scenarioMap.values()))
    },

    // Exposed for tests only
    _getAttempts() {
      return [...attempts]
    },
  }
}

export async function createDynamoStore({ tableName, docClient: injectedClient, commands: injectedCommands } = {}) {
  if (!tableName) {
    throw new Error('TABLE_NAME is required for DynamoDB store.')
  }

  let docClient = injectedClient
  let cmds = injectedCommands

  if (!docClient || !cmds) {
    const [{ DynamoDBClient }, { DynamoDBDocumentClient, GetCommand, PutCommand, QueryCommand, UpdateCommand }] =
      await Promise.all([
        import('@aws-sdk/client-dynamodb'),
        import('@aws-sdk/lib-dynamodb'),
      ])
    const baseClient = new DynamoDBClient({})
    docClient = DynamoDBDocumentClient.from(baseClient, {
      marshallOptions: { removeUndefinedValues: true },
    })
    cmds = { GetCommand, PutCommand, QueryCommand, UpdateCommand }
  }

  async function getInsights() {
    const [globalRes, scenarioRes] = await Promise.all([
      docClient.send(
        new cmds.GetCommand({
          TableName: tableName,
          Key: { pk: 'AGGREGATE#GLOBAL', sk: 'SUMMARY' },
        }),
      ),
      docClient.send(
        new cmds.QueryCommand({
          TableName: tableName,
          KeyConditionExpression: 'pk = :pk',
          ExpressionAttributeValues: { ':pk': 'AGGREGATE#SCENARIO' },
        }),
      ),
    ])

    return formatInsights(globalRes?.Item || null, scenarioRes?.Items || [])
  }

  async function recordAttempt(scored) {
    const now = new Date().toISOString()
    const expiresAt = Math.floor(Date.now() / 1000) + ATTEMPT_TTL_DAYS * 24 * 60 * 60

    await Promise.all([
      docClient.send(
        new cmds.PutCommand({
          TableName: tableName,
          Item: {
            pk: `ATTEMPT#${now.slice(0, 10)}`,
            sk: `${now}#${randomUUID()}`,
            scenarioId: scored.scenarioId,
            language: scored.language,
            questionsAnswered: scored.questionsAnswered,
            correct: scored.correct,
            mistakes: scored.mistakes,
            score: scored.score,
            perfect: scored.perfect,
            createdAt: now,
            expiresAt,
          },
        }),
      ),
      docClient.send(
        new cmds.UpdateCommand({
          TableName: tableName,
          Key: { pk: 'AGGREGATE#GLOBAL', sk: 'SUMMARY' },
          UpdateExpression:
            'ADD totalAttempts :one, totalQuestions :q, totalCorrect :c, totalMistakes :m, perfectRuns :p, languageEn :en, languageHi :hi SET updatedAt = :now',
          ExpressionAttributeValues: {
            ':one': 1,
            ':q': scored.questionsAnswered,
            ':c': scored.correct,
            ':m': scored.mistakes,
            ':p': scored.perfect ? 1 : 0,
            ':en': scored.language === 'en' ? 1 : 0,
            ':hi': scored.language === 'hi' ? 1 : 0,
            ':now': now,
          },
        }),
      ),
      docClient.send(
        new cmds.UpdateCommand({
          TableName: tableName,
          Key: { pk: 'AGGREGATE#SCENARIO', sk: `SCENARIO#${scored.scenarioId}` },
          UpdateExpression:
            'ADD attempts :one, questions :q, correct :c, mistakes :m, perfectRuns :p SET scenarioId = :sid, updatedAt = :now',
          ExpressionAttributeValues: {
            ':one': 1,
            ':q': scored.questionsAnswered,
            ':c': scored.correct,
            ':m': scored.mistakes,
            ':p': scored.perfect ? 1 : 0,
            ':sid': scored.scenarioId,
            ':now': now,
          },
        }),
      ),
    ])

    return getInsights()
  }

  return {
    kind: 'dynamodb',
    recordAttempt,
    getInsights,
  }
}
