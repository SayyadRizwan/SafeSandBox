import { useRef, useState } from 'react'
import { evaluateDecision, summarizeLesson } from '../services/learningLogic.js'
import { learningTranslations } from '../learningTranslations.js'

function initialState(scenario, language) {
  const first = scenario.questions[scenario.startQuestion]
  return {
    questionId: scenario.startQuestion,
    answered: false,
    pendingNextId: null,
    questionsAnswered: 0,
    correct: 0,
    mistakes: 0,
    answers: [],
    result: null,
    messages: [
      { id: 'welcome', role: 'guide', localizedText: { en: learningTranslations.en.guideGreeting, hi: learningTranslations.hi.guideGreeting } },
      { id: 'intro', role: 'guide', localizedText: scenario.intro },
      { id: `question-${scenario.startQuestion}`, role: 'guide', localizedText: first.prompt, question: true },
    ],
  }
}

export function useLearningSession(scenario, language) {
  const [session, setSession] = useState(() => initialState(scenario, language))
  const answerLock = useRef(false)
  const advanceLock = useRef(false)

  function answer(optionId) {
    if (session.answered || session.result || answerLock.current) return null
    const currentQuestion = scenario.questions[session.questionId]
    const option = currentQuestion?.options.find((item) => item.id === optionId)
    const decision = evaluateDecision(scenario, session.questionId, optionId)
    if (!option || !decision.valid) return null
    answerLock.current = true
    advanceLock.current = false
    setSession((current) => ({
      ...current,
      answered: true,
      pendingNextId: decision.nextQuestionId,
      questionsAnswered: current.questionsAnswered + 1,
      correct: current.correct + Number(decision.safe),
      mistakes: current.mistakes + Number(!decision.safe),
      answers: [...(current.answers || []), { questionId: current.questionId, optionId }],
      messages: [
        ...current.messages,
        { id: `answer-${current.questionsAnswered}`, role: 'learner', localizedText: option.text },
        { id: `reaction-${current.questionsAnswered}`, role: 'guide', localizedText: decision.reaction, reaction: decision.safe ? 'safe' : 'care' },
        { id: `tip-${current.questionsAnswered}`, role: 'guide', localizedText: decision.tip, tip: true },
      ],
    }))
    return decision
  }

  function continueSession() {
    if (!session.answered || session.result || advanceLock.current) return null
    advanceLock.current = true
    if (session.pendingNextId) {
      const nextQuestionId = session.pendingNextId
      const nextQuestion = scenario.questions[nextQuestionId]
      if (!nextQuestion) return null
      setSession((current) => ({
        ...current,
        questionId: nextQuestionId,
        answered: false,
        pendingNextId: null,
        messages: [...current.messages, { id: `question-${nextQuestionId}`, role: 'guide', localizedText: nextQuestion.prompt, question: true }],
      }))
      answerLock.current = false
      return null
    }
    const result = summarizeLesson(scenario, session)
    setSession((current) => ({ ...current, result }))
    return result
  }

  function restart() {
    answerLock.current = false
    advanceLock.current = false
    setSession(initialState(scenario, language))
  }

  return { session, answer, continueSession, restart }
}
