import { SCENARIO_CATALOG } from './scenariosCatalog.mjs'

const ALLOWED_TOP_KEYS = new Set(['scenarioId', 'language', 'answers'])
const ALLOWED_ANSWER_KEYS = new Set(['questionId', 'optionId'])
const ALLOWED_LANGUAGES = new Set(['en', 'hi'])
const SENSITIVE_KEY_PATTERN = /(otp|pin|password|passcode|cvv|account|bank|card|phone|mobile|email|message|text|name|user)/i

export function validateAttemptPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { valid: false, error: 'Payload must be a JSON object.' }
  }

  for (const key of Object.keys(payload)) {
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      return { valid: false, error: `Disallowed sensitive field: ${key}` }
    }
    if (!ALLOWED_TOP_KEYS.has(key)) {
      return { valid: false, error: `Unexpected field: ${key}` }
    }
  }

  const { scenarioId, language, answers } = payload

  if (typeof scenarioId !== 'string' || !Object.hasOwn(SCENARIO_CATALOG, scenarioId)) {
    return { valid: false, error: 'Unknown or missing scenarioId.' }
  }

  if (typeof language !== 'string' || !ALLOWED_LANGUAGES.has(language)) {
    return { valid: false, error: 'Language must be "en" or "hi".' }
  }

  if (!Array.isArray(answers) || answers.length === 0 || answers.length > 10) {
    return { valid: false, error: 'Answers must be a non-empty array.' }
  }

  const scenario = SCENARIO_CATALOG[scenarioId]
  let expectedQuestionId = scenario.startQuestion
  const visitedQuestions = new Set()
  const normalizedAnswers = []

  for (let i = 0; i < answers.length; i += 1) {
    const step = answers[i]
    if (!step || typeof step !== 'object' || Array.isArray(step)) {
      return { valid: false, error: `Answer at index ${i} must be an object.` }
    }

    for (const key of Object.keys(step)) {
      if (!ALLOWED_ANSWER_KEYS.has(key)) {
        return { valid: false, error: `Unexpected answer field: ${key}` }
      }
    }

    if (!expectedQuestionId) {
      return { valid: false, error: 'Extra answers submitted after lesson completion.' }
    }

    const { questionId, optionId } = step
    if (typeof questionId !== 'string' || typeof optionId !== 'string') {
      return { valid: false, error: `Answer at index ${i} must include string questionId and optionId.` }
    }

    if (questionId !== expectedQuestionId || visitedQuestions.has(questionId)) {
      return { valid: false, error: `Invalid question sequence at "${questionId}".` }
    }

    const questionOptions = scenario.questions[questionId]
    if (!questionOptions || !Object.hasOwn(questionOptions, optionId)) {
      return { valid: false, error: `Invalid option "${optionId}" for question "${questionId}".` }
    }

    visitedQuestions.add(questionId)
    normalizedAnswers.push({ questionId, optionId })
    expectedQuestionId = questionOptions[optionId].next
  }

  if (expectedQuestionId !== null) {
    return { valid: false, error: 'Lesson path is incomplete.' }
  }

  return {
    valid: true,
    value: {
      scenarioId,
      language,
      answers: normalizedAnswers,
    },
  }
}
