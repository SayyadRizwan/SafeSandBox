// Pure, immutable branching-lesson engine. No React, no storage, no I/O.
//
// State shape (JSON-serialisable, safe to keep in LocalStorage):
//   { version: 1, lessonId, history: [nodeId, ...], answers: [{ nodeId, optionId, correct }] }
//
// Flow per decision: selectOption() records the answer (explanation can now be
// shown), then advance() moves to the option's next node. selectOption() is a
// no-op once the current node is answered, which prevents double submission.

import { validateLesson } from './lessonValidator.js';

export const STATE_VERSION = 1;

export function getText(textObj, lang = 'en') {
  if (!textObj) return '';
  return textObj[lang] || textObj.en || '';
}

export function loadLesson(lesson) {
  const { valid, errors } = validateLesson(lesson);
  if (!valid) {
    const err = new Error(`Invalid lesson "${lesson && lesson.id}": ${errors.map((e) => e.code).join(', ')}`);
    err.errors = errors;
    throw err;
  }
  return lesson;
}

export function createState(lesson) {
  return { version: STATE_VERSION, lessonId: lesson.id, history: [lesson.startNode], answers: [] };
}

export const retryLesson = createState;

export function getCurrentNode(lesson, state) {
  return lesson.nodes[state.history[state.history.length - 1]] || null;
}

export function isComplete(lesson, state) {
  const node = getCurrentNode(lesson, state);
  return !!node && node.end === true;
}

export function hasAnsweredCurrent(state) {
  return state.answers.length >= state.history.length;
}

// Options the learner may pick right now (none once answered or at an end node).
export function getAvailableOptions(lesson, state) {
  const node = getCurrentNode(lesson, state);
  if (!node || node.end || hasAnsweredCurrent(state)) return [];
  return node.options;
}

export function selectOption(lesson, state, optionId) {
  const node = getCurrentNode(lesson, state);
  if (!node || node.end || hasAnsweredCurrent(state)) return state;
  const option = node.options.find((o) => o.id === optionId);
  if (!option) return state;
  return {
    ...state,
    answers: [...state.answers, { nodeId: node.id, optionId: option.id, correct: option.correct === true }],
  };
}

// Feedback for the answer just given at the current node, or null.
export function getFeedback(lesson, state) {
  if (!hasAnsweredCurrent(state)) return null;
  const node = getCurrentNode(lesson, state);
  const last = state.answers[state.answers.length - 1];
  const option = node && node.options && node.options.find((o) => o.id === last.optionId);
  if (!option) return null;
  return {
    optionId: option.id,
    correct: last.correct,
    explanation: option.explanation,
    tip: option.tip || node.tip || null,
  };
}

// Move to the node chosen by the last answer. No-op until the node is answered.
export function advance(lesson, state) {
  if (!hasAnsweredCurrent(state)) return state;
  const node = getCurrentNode(lesson, state);
  if (!node || node.end) return state;
  const last = state.answers[state.answers.length - 1];
  const option = node.options.find((o) => o.id === last.optionId);
  if (!option || !lesson.nodes[option.next]) return state;
  return { ...state, history: [...state.history, option.next] };
}

// Shortest number of decisions from nodeId to any end node (Infinity if none).
export function distanceToEnd(lesson, nodeId) {
  const reverse = {};
  const dist = {};
  const queue = [];
  for (const [id, node] of Object.entries(lesson.nodes)) {
    if (node.end) {
      dist[id] = 0;
      queue.push(id);
    } else {
      for (const opt of node.options || []) (reverse[opt.next] ||= []).push(id);
    }
  }
  while (queue.length) {
    const cur = queue.shift();
    for (const prev of reverse[cur] || []) {
      if (dist[prev] === undefined) {
        dist[prev] = dist[cur] + 1;
        queue.push(prev);
      }
    }
  }
  return dist[nodeId] ?? Infinity;
}

// Progress is decisions made / (decisions made + shortest remaining decisions),
// so it only moves forward as the learner commits to choices.
export function getProgress(lesson, state) {
  const decisions = state.answers.length;
  if (isComplete(lesson, state)) return { decisions, remaining: 0, percent: 100, completed: true };
  let pendingId = getCurrentNode(lesson, state).id;
  if (hasAnsweredCurrent(state)) {
    const last = state.answers[state.answers.length - 1];
    const opt = lesson.nodes[pendingId].options.find((o) => o.id === last.optionId);
    pendingId = opt.next;
  }
  const remaining = distanceToEnd(lesson, pendingId);
  const percent = Number.isFinite(remaining) ? Math.round((decisions / (decisions + remaining)) * 100) : 0;
  return { decisions, remaining, percent, completed: false };
}

export function calculateResult(lesson, state) {
  const decisions = state.answers.length;
  const correct = state.answers.filter((a) => a.correct).length;
  const completed = isComplete(lesson, state);
  const endNode = completed ? getCurrentNode(lesson, state) : null;
  return {
    completed,
    decisions,
    correct,
    incorrect: decisions - correct,
    percent: decisions === 0 ? 0 : Math.round((correct / decisions) * 100),
    path: [...state.history],
    outcomeNodeId: endNode ? endNode.id : null,
    takeaway: endNode ? endNode.takeaway : completed ? lesson.takeaway : null,
    lessonTakeaway: lesson.takeaway,
  };
}

// Defensive restore for saved state (e.g. from LocalStorage). Anything that does
// not match the lesson falls back to a fresh start instead of crashing the UI.
export function restoreState(lesson, saved) {
  try {
    if (!saved || saved.version !== STATE_VERSION || saved.lessonId !== lesson.id) return createState(lesson);
    const { history, answers } = saved;
    if (!Array.isArray(history) || !Array.isArray(answers) || history[0] !== lesson.startNode) return createState(lesson);
    if (answers.length > history.length || answers.length < history.length - 1) return createState(lesson);
    for (let i = 0; i < history.length; i++) {
      const node = lesson.nodes[history[i]];
      if (!node) return createState(lesson);
      const ans = answers[i];
      if (ans) {
        const opt = !node.end && node.options.find((o) => o.id === ans.optionId);
        if (!opt || ans.nodeId !== node.id) return createState(lesson);
        if (i + 1 < history.length && history[i + 1] !== opt.next) return createState(lesson);
      } else if (i !== history.length - 1) {
        return createState(lesson);
      }
    }
    return {
      version: STATE_VERSION,
      lessonId: lesson.id,
      history: [...history],
      answers: answers.map((a) => ({ nodeId: a.nodeId, optionId: a.optionId, correct: lesson.nodes[a.nodeId].options.find((o) => o.id === a.optionId).correct === true })),
    };
  } catch {
    return createState(lesson);
  }
}
