import { SCENARIO_CATALOG } from './scenariosCatalog.mjs'

export function scoreAttempt({ scenarioId, language, answers }) {
  const scenario = SCENARIO_CATALOG[scenarioId]
  let correct = 0
  let mistakes = 0

  const stepResults = answers.map(({ questionId, optionId }) => {
    const choice = scenario.questions[questionId][optionId]
    const safe = Boolean(choice.safe)
    if (safe) correct += 1
    else mistakes += 1
    return { questionId, optionId, safe }
  })

  const questionsAnswered = stepResults.length
  const score = questionsAnswered ? Math.round((correct / questionsAnswered) * 100) : 0

  return {
    scenarioId,
    language,
    questionsAnswered,
    correct,
    mistakes,
    score,
    perfect: mistakes === 0,
    stepResults,
  }
}
