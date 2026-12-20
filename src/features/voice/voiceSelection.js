const DEVANAGARI_RE = /[\u0900-\u097F]/

export function normalizeLangTag(lang) {
  return String(lang || '').trim().replace(/_/g, '-').toLowerCase()
}

export function containsDevanagari(text) {
  return DEVANAGARI_RE.test(String(text || ''))
}

export function isHindiVoice(voice) {
  const tag = normalizeLangTag(voice?.lang)
  return tag === 'hi' || tag.startsWith('hi-')
}

export function isEnglishVoice(voice) {
  const tag = normalizeLangTag(voice?.lang)
  return tag === 'en' || tag.startsWith('en-')
}

export function pickHindiVoice(voices) {
  if (!Array.isArray(voices) || voices.length === 0) return null

  const exactHiIn = voices.filter((v) => normalizeLangTag(v?.lang) === 'hi-in')
  if (exactHiIn.length > 0) {
    return exactHiIn.find((v) => v.default) || exactHiIn.find((v) => v.localService) || exactHiIn[0]
  }

  const compatibleHi = voices.filter((v) => isHindiVoice(v))
  if (compatibleHi.length > 0) {
    return compatibleHi.find((v) => v.default) || compatibleHi.find((v) => v.localService) || compatibleHi[0]
  }

  return null
}

export function pickEnglishVoice(voices) {
  if (!Array.isArray(voices) || voices.length === 0) return null

  const preferredTags = ['en-in', 'en-gb', 'en-us']
  for (const tag of preferredTags) {
    const matches = voices.filter((v) => normalizeLangTag(v?.lang) === tag)
    if (matches.length > 0) {
      return matches.find((v) => v.default) || matches.find((v) => v.localService) || matches[0]
    }
  }

  const anyEn = voices.filter((v) => isEnglishVoice(v))
  if (anyEn.length > 0) {
    return anyEn.find((v) => v.default) || anyEn.find((v) => v.localService) || anyEn[0]
  }

  return null
}

/**
 * Resolves the speech synthesis voice and locale for a target language and text.
 * Never selects or falls back to an English voice for Hindi or Devanagari content.
 */
export function resolveSpeechConfig(voices, targetLang = 'en', text = '') {
  const requiresHindi = targetLang === 'hi' || containsDevanagari(text)

  if (requiresHindi) {
    const hindiVoice = pickHindiVoice(voices)
    return {
      effectiveLang: 'hi',
      requestedLang: 'hi-IN',
      voice: hindiVoice,
      available: Boolean(hindiVoice),
      missingHindiVoice: !hindiVoice,
    }
  }

  const englishVoice = pickEnglishVoice(voices)
  return {
    effectiveLang: 'en',
    requestedLang: englishVoice?.lang ? normalizeLangTag(englishVoice.lang) === 'en-in' ? 'en-IN' : englishVoice.lang : 'en-IN',
    voice: englishVoice,
    available: true,
    missingHindiVoice: false,
  }
}
