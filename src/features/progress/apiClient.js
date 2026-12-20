const DEFAULT_TIMEOUT_MS = 4000

export function getApiBaseUrl(overrideUrl) {
  if (typeof overrideUrl === 'string') {
    return overrideUrl.trim().replace(/\/+$/, '')
  }
  try {
    const raw = import.meta.env?.VITE_API_BASE_URL
    return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : ''
  } catch {
    return ''
  }
}

async function requestJson(url, options = {}, { fetchImpl = globalThis.fetch, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  if (typeof fetchImpl !== 'function') {
    return { ok: false, status: 0, data: null, error: 'Fetch unavailable' }
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null

  try {
    const response = await fetchImpl(url, {
      ...options,
      signal: controller?.signal,
    })
    const text = await response.text()
    let data = null
    try {
      data = text ? JSON.parse(text) : null
    } catch {
      data = null
    }
    return {
      ok: response.ok,
      status: response.status,
      data,
      error: response.ok ? null : data?.error || `HTTP ${response.status}`,
    }
  } catch (err) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: err?.message || 'Network error',
    }
  } finally {
    if (timer) clearTimeout(timer)
  }
}

export async function submitAnonymousAttempt(payload, opts = {}) {
  const baseUrl = getApiBaseUrl(opts.baseUrl)
  if (!baseUrl) {
    return { enabled: false, ok: false, fallback: true, attempt: null, insights: null }
  }

  const sanitized = {
    scenarioId: String(payload?.scenarioId || ''),
    language: payload?.language === 'hi' ? 'hi' : 'en',
    answers: Array.isArray(payload?.answers)
      ? payload.answers.map((a) => ({
          questionId: String(a?.questionId || ''),
          optionId: String(a?.optionId || ''),
        }))
      : [],
  }

  const result = await requestJson(
    `${baseUrl}/attempts`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sanitized),
    },
    opts,
  )

  if (!result.ok || !result.data?.accepted) {
    return {
      enabled: true,
      ok: false,
      fallback: true,
      attempt: null,
      insights: null,
      error: result.error,
    }
  }

  return {
    enabled: true,
    ok: true,
    fallback: false,
    attempt: result.data.attempt || null,
    insights: result.data.insights || null,
  }
}

export async function fetchCommunityInsights(opts = {}) {
  const baseUrl = getApiBaseUrl(opts.baseUrl)
  if (!baseUrl) {
    return { enabled: false, ok: false, fallback: true, insights: null }
  }

  const result = await requestJson(
    `${baseUrl}/insights`,
    { method: 'GET' },
    opts,
  )

  if (!result.ok || !result.data?.insights) {
    return {
      enabled: true,
      ok: false,
      fallback: true,
      insights: null,
      error: result.error,
    }
  }

  return {
    enabled: true,
    ok: true,
    fallback: false,
    insights: result.data.insights,
  }
}
