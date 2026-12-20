const KEY = 'safesandbox.progress.v1'
const EMPTY = { attempts: 0, correct: 0, incorrect: 0, byScenario: {}, lessonResults: {}, lastLessonId: null }

export function readProgress() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const value = JSON.parse(raw)
    if (!value || typeof value !== 'object') return EMPTY
    return {
      ...EMPTY,
      ...value,
      byScenario: value.byScenario && typeof value.byScenario === 'object' ? value.byScenario : {},
      lessonResults: value.lessonResults && typeof value.lessonResults === 'object' ? value.lessonResults : {},
    }
  } catch { return EMPTY }
}

export function recordAttempt(current, scenarioId, isCorrect) {
  const row = current.byScenario[scenarioId] || { attempts: 0, correct: 0, incorrect: 0, lastCorrect: null }
  const updated = { ...current, attempts: current.attempts + 1, correct: current.correct + Number(isCorrect), incorrect: current.incorrect + Number(!isCorrect), byScenario: { ...current.byScenario, [scenarioId]: { attempts: row.attempts + 1, correct: row.correct + Number(isCorrect), incorrect: row.incorrect + Number(!isCorrect), lastCorrect: isCorrect } } }
  try { localStorage.setItem(KEY, JSON.stringify(updated)) } catch { /* Progress stays available for this session. */ }
  return updated
}

export function recordLessonResult(current, scenarioId, result) {
  const questions = Math.max(0, Number(result.questionsAnswered) || 0)
  const correct = Math.max(0, Math.min(questions, Number(result.correct) || 0))
  const mistakes = Math.max(0, questions - correct)
  const previousScenario = current.byScenario[scenarioId] || { attempts: 0, correct: 0, incorrect: 0, lastCorrect: null }
  const previousResult = current.lessonResults?.[scenarioId] || { plays: 0, bestScore: 0 }
  const updated = {
    ...current,
    attempts: current.attempts + questions,
    correct: current.correct + correct,
    incorrect: current.incorrect + mistakes,
    lastLessonId: scenarioId,
    byScenario: {
      ...current.byScenario,
      [scenarioId]: {
        attempts: previousScenario.attempts + questions,
        correct: previousScenario.correct + correct,
        incorrect: previousScenario.incorrect + mistakes,
        lastCorrect: mistakes === 0,
      },
    },
    lessonResults: {
      ...current.lessonResults,
      [scenarioId]: {
        plays: previousResult.plays + 1,
        lastScore: result.score,
        bestScore: Math.max(previousResult.bestScore, result.score),
        questionsAnswered: questions,
        correct,
        mistakes,
        completedAt: new Date().toISOString(),
      },
    },
  }
  try { localStorage.setItem(KEY, JSON.stringify(updated)) } catch { /* Keep this lesson result in memory for the current session. */ }
  return updated
}
