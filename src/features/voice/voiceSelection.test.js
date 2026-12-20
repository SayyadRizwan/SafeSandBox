import test from 'node:test'
import assert from 'node:assert/strict'
import { containsDevanagari, pickHindiVoice, resolveSpeechConfig } from './voiceSelection.js'

const ENGLISH_ONLY_VOICES = [
  { name: 'Microsoft David - English (United States)', lang: 'en-US', default: true, localService: true },
  { name: 'Microsoft Ravi - English (India)', lang: 'en-IN', default: false, localService: true },
]

const MIXED_VOICES_WITH_HINDI = [
  ...ENGLISH_ONLY_VOICES,
  { name: 'Generic Hindi', lang: 'hi', default: false, localService: false },
  { name: 'Microsoft Swara - Hindi (India)', lang: 'hi-IN', default: false, localService: true },
]

test('complete Hindi sentence in Devanagari requests hi-IN and prefers hi-IN voice', () => {
  const hindiSentence = 'कृपया अपनी जानकारी सुरक्षित रखें और किसी अनजान लिंक पर क्लिक न करें।'
  const config = resolveSpeechConfig(MIXED_VOICES_WITH_HINDI, 'hi', hindiSentence)

  assert.equal(config.effectiveLang, 'hi')
  assert.equal(config.requestedLang, 'hi-IN')
  assert.equal(config.available, true)
  assert.equal(config.missingHindiVoice, false)
  assert.equal(config.voice?.name, 'Microsoft Swara - Hindi (India)')
  assert.equal(config.voice?.lang, 'hi-IN')
})

test('mixed Hindi-English sentence with OTP, UPI and KYC uses Hindi voice and hi-IN', () => {
  const mixedSentence = 'अपना OTP, UPI PIN और KYC विवरण किसी भी अनजान व्यक्ति को न बताएँ।'
  const config = resolveSpeechConfig(MIXED_VOICES_WITH_HINDI, 'hi', mixedSentence)

  assert.equal(containsDevanagari(mixedSentence), true)
  assert.equal(config.effectiveLang, 'hi')
  assert.equal(config.requestedLang, 'hi-IN')
  assert.equal(config.available, true)
  assert.equal(config.voice?.lang, 'hi-IN')
})

test('complete English sentence uses appropriate English voice', () => {
  const englishSentence = 'Never share your OTP, UPI PIN, or KYC details with unknown callers.'
  const config = resolveSpeechConfig(MIXED_VOICES_WITH_HINDI, 'en', englishSentence)

  assert.equal(containsDevanagari(englishSentence), false)
  assert.equal(config.effectiveLang, 'en')
  assert.equal(config.available, true)
  assert.equal(config.missingHindiVoice, false)
  assert.equal(config.voice?.lang, 'en-IN')
})

test('when no Hindi voice is installed, never falls back to English voice', () => {
  const hindiSentence = 'अपना OTP, UPI PIN और KYC विवरण किसी को न बताएँ।'

  const configHi = resolveSpeechConfig(ENGLISH_ONLY_VOICES, 'hi', hindiSentence)
  assert.equal(configHi.effectiveLang, 'hi')
  assert.equal(configHi.requestedLang, 'hi-IN')
  assert.equal(configHi.available, false)
  assert.equal(configHi.missingHindiVoice, true)
  assert.equal(configHi.voice, null)

  // Even if language param is 'en', Devanagari text must not silently use an English voice
  const configDevanagari = resolveSpeechConfig(ENGLISH_ONLY_VOICES, 'en', hindiSentence)
  assert.equal(configDevanagari.missingHindiVoice, true)
  assert.equal(configDevanagari.voice, null)

  // Empty voice list (e.g. unavailable voices) also blocks silent English fallback
  const configEmpty = resolveSpeechConfig([], 'hi', hindiSentence)
  assert.equal(configEmpty.missingHindiVoice, true)
  assert.equal(configEmpty.voice, null)
})

test('compatible Hindi variants (e.g. hi_IN or hi) are matched when hi-IN is absent', () => {
  const underscoreVoices = [
    ...ENGLISH_ONLY_VOICES,
    { name: 'Android Hindi', lang: 'hi_IN', default: false, localService: true },
  ]
  const pickedUnderscore = pickHindiVoice(underscoreVoices)
  assert.equal(pickedUnderscore?.name, 'Android Hindi')

  const genericVoices = [
    ...ENGLISH_ONLY_VOICES,
    { name: 'Fallback Hindi', lang: 'hi', default: false, localService: false },
  ]
  const config = resolveSpeechConfig(genericVoices, 'hi', 'नमस्ते')
  assert.equal(config.available, true)
  assert.equal(config.requestedLang, 'hi-IN')
  assert.equal(config.voice?.name, 'Fallback Hindi')
})
