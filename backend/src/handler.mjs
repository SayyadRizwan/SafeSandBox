import { scoreAttempt } from './scoring.mjs'
import { createDynamoStore, createInMemoryStore } from './store.mjs'
import { validateAttemptPayload } from './validation.mjs'

const MAX_BODY_BYTES = 8192

function jsonResponse(statusCode, body, allowedOrigin = '*') {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
    },
    body: JSON.stringify(body),
  }
}

function parseBody(event) {
  if (!event?.body) return { ok: false, error: 'Request body is required.' }
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, 'base64').toString('utf8')
    : String(event.body)

  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
    return { ok: false, error: 'Payload exceeds maximum allowed size.' }
  }

  try {
    return { ok: true, data: JSON.parse(raw) }
  } catch {
    return { ok: false, error: 'Invalid JSON body.' }
  }
}

export function createHandler(storeOrFactory, { allowedOrigin = process.env.ALLOWED_ORIGIN || '*' } = {}) {
  return async function apiHandler(event) {
    const method = (event?.requestContext?.http?.method || event?.httpMethod || 'GET').toUpperCase()
    const rawPath = event?.rawPath || event?.path || '/'
    const path = rawPath.replace(/\/+$/, '') || '/'

    if (method === 'OPTIONS') {
      return {
        statusCode: 204,
        headers: {
          'Access-Control-Allow-Origin': allowedOrigin,
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
        body: '',
      }
    }

    try {
      const store = typeof storeOrFactory === 'function' ? await storeOrFactory() : await storeOrFactory

      if (method === 'GET' && path === '/health') {
        return jsonResponse(200, { ok: true, service: 'safesandbox-api', storage: store.kind }, allowedOrigin)
      }

      if (method === 'GET' && path === '/insights') {
        const insights = await store.getInsights()
        return jsonResponse(200, { insights }, allowedOrigin)
      }

      if (method === 'POST' && path === '/attempts') {
        const parsed = parseBody(event)
        if (!parsed.ok) {
          return jsonResponse(400, { error: parsed.error }, allowedOrigin)
        }

        const validation = validateAttemptPayload(parsed.data)
        if (!validation.valid) {
          return jsonResponse(400, { error: validation.error }, allowedOrigin)
        }

        const attempt = scoreAttempt(validation.value)
        const insights = await store.recordAttempt(attempt)

        return jsonResponse(
          201,
          {
            accepted: true,
            attempt: {
              scenarioId: attempt.scenarioId,
              language: attempt.language,
              questionsAnswered: attempt.questionsAnswered,
              correct: attempt.correct,
              mistakes: attempt.mistakes,
              score: attempt.score,
              perfect: attempt.perfect,
            },
            insights,
          },
          allowedOrigin,
        )
      }

      return jsonResponse(404, { error: 'Route not found.' }, allowedOrigin)
    } catch (err) {
      console.error('SafeSandbox API error:', err?.name || 'Error', err?.message || '')
      return jsonResponse(500, { error: 'Unable to process request right now.' }, allowedOrigin)
    }
  }
}

let cachedStorePromise = null
function getDefaultStore() {
  if (!cachedStorePromise) {
    const tableName = process.env.TABLE_NAME
    cachedStorePromise = tableName
      ? createDynamoStore({ tableName })
      : Promise.resolve(createInMemoryStore())
  }
  return cachedStorePromise
}

export const handler = createHandler(getDefaultStore)
