export function evaluateDecision(scenario, questionId, optionId) {
  const currentQuestion = scenario.questions[questionId]
  const selected = currentQuestion?.options.find((option) => option.id === optionId)
  if (!selected) return { valid: false, safe: false, nextQuestionId: null }
  return {
    valid: true,
    safe: selected.safe,
    reaction: selected.reaction,
    tip: selected.tip,
    nextQuestionId: selected.next,
  }
}

export function summarizeLesson(scenario, session) {
  const questionsAnswered = session.questionsAnswered
  return {
    questionsAnswered,
    correct: session.correct,
    mistakes: session.mistakes,
    score: questionsAnswered ? Math.round((session.correct / questionsAnswered) * 100) : 0,
    takeaway: scenario.takeaway,
    answers: Array.isArray(session.answers) ? session.answers : [],
  }
}
