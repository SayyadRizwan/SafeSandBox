import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  advance,
  calculateResult,
  createState,
  distanceToEnd,
  getAvailableOptions,
  getCurrentNode,
  getFeedback,
  getProgress,
  getText,
  hasAnsweredCurrent,
  isComplete,
  loadLesson,
  restoreState,
  retryLesson,
  selectOption,
} from './lessonEngine.js';
import { demoLibraryLesson } from './demoLesson.js';

const lesson = loadLesson(demoLibraryLesson);

// Pick an option and move on, for scripted walks through the lesson.
const step = (s, optionId) => advance(lesson, selectOption(lesson, s, optionId));
const walk = (ids) => ids.reduce(step, createState(lesson));

test('loadLesson rejects invalid lessons and exposes the error list', () => {
  const bad = structuredClone(demoLibraryLesson);
  delete bad.startNode;
  assert.throws(() => loadLesson(bad), (e) => e.errors.some((x) => x.code === 'MISSING_START'));
});

test('starts at the start node with the right options', () => {
  const s = createState(lesson);
  assert.equal(getCurrentNode(lesson, s).id, 'start');
  assert.deepEqual(getAvailableOptions(lesson, s).map((o) => o.id), ['ask', 'browse']);
  assert.equal(isComplete(lesson, s), false);
});

test('different choices lead to different paths', () => {
  const good = walk(['ask', 'show_card', 'note_date']);
  const late = walk(['ask', 'show_card', 'ignore']);
  const lost = walk(['browse', 'leave']);
  assert.equal(getCurrentNode(lesson, good).id, 'end_good');
  assert.equal(getCurrentNode(lesson, late).id, 'end_late');
  assert.equal(getCurrentNode(lesson, lost).id, 'end_left');
  assert.deepEqual(good.history, ['start', 'librarian', 'borrow', 'end_good']);
  assert.deepEqual(lost.history, ['start', 'wander', 'end_left']);
});

test('branches can rejoin: browsing then asking reaches the librarian', () => {
  const s = walk(['browse', 'ask_now']);
  assert.equal(getCurrentNode(lesson, s).id, 'librarian');
});

test('forgotten card branch recovers via sign up', () => {
  const s = walk(['ask', 'no_card', 'sign_up']);
  assert.equal(getCurrentNode(lesson, s).id, 'end_good');
  assert.equal(calculateResult(lesson, s).correct, 2);
});

test('a response cannot be submitted twice', () => {
  const once = selectOption(lesson, createState(lesson), 'ask');
  const twice = selectOption(lesson, once, 'browse');
  assert.equal(twice, once);
  assert.equal(twice.answers.length, 1);
  assert.equal(twice.answers[0].optionId, 'ask');
});

test('options are hidden after answering and feedback appears', () => {
  const s = selectOption(lesson, createState(lesson), 'browse');
  assert.equal(hasAnsweredCurrent(s), true);
  assert.deepEqual(getAvailableOptions(lesson, s), []);
  const fb = getFeedback(lesson, s);
  assert.equal(fb.correct, false);
  assert.ok(fb.explanation.en && fb.explanation.hi);
  assert.equal(getFeedback(lesson, createState(lesson)), null);
});

test('advance does nothing before an answer is chosen', () => {
  const s = createState(lesson);
  assert.equal(advance(lesson, s), s);
});

test('unknown option ids are ignored', () => {
  const s = createState(lesson);
  assert.equal(selectOption(lesson, s, 'does-not-exist'), s);
});

test('nothing can be selected or advanced at an end node', () => {
  const s = walk(['browse', 'leave']);
  assert.equal(isComplete(lesson, s), true);
  assert.equal(selectOption(lesson, s, 'ask'), s);
  assert.equal(advance(lesson, s), s);
  assert.deepEqual(getAvailableOptions(lesson, s), []);
});

test('node tip is used as feedback tip unless the option has its own', () => {
  const s = selectOption(lesson, walk(['ask', 'show_card']), 'note_date');
  assert.equal(getFeedback(lesson, s).tip.en, lesson.nodes.borrow.tip.en);
});

test('calculateResult for a perfect run', () => {
  const r = calculateResult(lesson, walk(['ask', 'show_card', 'ask_renew']));
  assert.equal(r.completed, true);
  assert.equal(r.decisions, 3);
  assert.equal(r.correct, 3);
  assert.equal(r.percent, 100);
  assert.equal(r.outcomeNodeId, 'end_good');
  assert.equal(r.takeaway.en, lesson.nodes.end_good.takeaway.en);
});

test('calculateResult for a mixed run', () => {
  const r = calculateResult(lesson, walk(['browse', 'ask_now', 'no_card', 'sign_up']));
  assert.equal(r.decisions, 4);
  assert.equal(r.correct, 2);
  assert.equal(r.incorrect, 2);
  assert.equal(r.percent, 50);
  assert.deepEqual(r.path, ['start', 'wander', 'librarian', 'register', 'end_good']);
});

test('calculateResult before completion has no takeaway', () => {
  const r = calculateResult(lesson, step(createState(lesson), 'ask'));
  assert.equal(r.completed, false);
  assert.equal(r.takeaway, null);
  assert.equal(r.outcomeNodeId, null);
});

test('distanceToEnd uses the shortest route', () => {
  assert.equal(distanceToEnd(lesson, 'end_good'), 0);
  assert.equal(distanceToEnd(lesson, 'wander'), 1);
  assert.equal(distanceToEnd(lesson, 'start'), 2);
});

test('progress rises as decisions are made and ends at 100', () => {
  let s = createState(lesson);
  const seen = [getProgress(lesson, s).percent];
  for (const id of ['ask', 'show_card', 'note_date']) {
    s = selectOption(lesson, s, id);
    seen.push(getProgress(lesson, s).percent);
    s = advance(lesson, s);
    seen.push(getProgress(lesson, s).percent);
  }
  assert.equal(seen[0], 0);
  assert.equal(seen.at(-1), 100);
  assert.equal(getProgress(lesson, s).completed, true);
  for (let i = 1; i < seen.length; i++) assert.ok(seen[i] >= seen[i - 1], `progress went backwards: ${seen}`);
});

test('retry returns a fresh state at the start node', () => {
  const finished = walk(['browse', 'leave']);
  const again = retryLesson(lesson);
  assert.deepEqual(again, createState(lesson));
  assert.equal(getCurrentNode(lesson, again).id, 'start');
  assert.deepEqual(again.answers, []);
  assert.equal(finished.answers.length, 2); // original state untouched
});

test('engine functions do not mutate the state they receive', () => {
  const s = createState(lesson);
  const frozen = Object.freeze({ ...s, history: Object.freeze([...s.history]), answers: Object.freeze([]) });
  const picked = selectOption(lesson, frozen, 'ask');
  const moved = advance(lesson, picked);
  assert.equal(frozen.answers.length, 0);
  assert.equal(moved.history.length, 2);
});

test('restoreState accepts valid saved progress, including mid-decision', () => {
  const mid = selectOption(lesson, step(createState(lesson), 'ask'), 'show_card');
  const restored = restoreState(lesson, JSON.parse(JSON.stringify(mid)));
  assert.deepEqual(restored, mid);
});

test('restoreState falls back to a fresh start for bad or foreign data', () => {
  const fresh = createState(lesson);
  assert.deepEqual(restoreState(lesson, null), fresh);
  assert.deepEqual(restoreState(lesson, { version: 99 }), fresh);
  assert.deepEqual(restoreState(lesson, { ...fresh, lessonId: 'other' }), fresh);
  assert.deepEqual(restoreState(lesson, { ...fresh, history: ['ghost'] }), fresh);
  const tampered = walk(['ask', 'show_card']);
  tampered.history[1] = 'register'; // contradicts the recorded answer
  assert.deepEqual(restoreState(lesson, tampered), fresh);
});

test('getText falls back to English when a language is missing', () => {
  assert.equal(getText({ en: 'Hello', hi: 'नमस्ते' }, 'hi'), 'नमस्ते');
  assert.equal(getText({ en: 'Hello' }, 'hi'), 'Hello');
  assert.equal(getText(undefined, 'hi'), '');
});

test('every path through the demo lesson terminates', () => {
  const finish = (s, depth = 0) => {
    assert.ok(depth < 20, 'path did not terminate');
    if (isComplete(lesson, s)) return 1;
    return getAvailableOptions(lesson, s).reduce((n, o) => n + finish(step(s, o.id), depth + 1), 0);
  };
  assert.ok(finish(createState(lesson)) >= 5);
});
