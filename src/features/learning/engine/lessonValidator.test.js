import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateLesson } from './lessonValidator.js';
import { demoLibraryLesson } from './demoLesson.js';

const clone = () => structuredClone(demoLibraryLesson);
const codes = (lesson) => validateLesson(lesson).errors.map((e) => e.code);

test('demo lesson is valid', () => {
  const res = validateLesson(demoLibraryLesson);
  assert.deepEqual(res.errors, []);
  assert.equal(res.valid, true);
});

test('missing start node', () => {
  const l = clone();
  delete l.startNode;
  assert.ok(codes(l).includes('MISSING_START'));
});

test('start node that does not exist', () => {
  const l = clone();
  l.startNode = 'nope';
  assert.ok(codes(l).includes('START_NODE_NOT_FOUND'));
});

test('broken node reference', () => {
  const l = clone();
  l.nodes.start.options[0].next = 'ghost';
  assert.ok(codes(l).includes('BROKEN_REFERENCE'));
});

test('missing response options', () => {
  const l = clone();
  l.nodes.wander.options = [l.nodes.wander.options[0]];
  assert.ok(codes(l).includes('MISSING_OPTIONS'));
  l.nodes.wander.options = undefined;
  assert.ok(codes(l).includes('MISSING_OPTIONS'));
});

test('too many options', () => {
  const l = clone();
  const o = l.nodes.borrow.options;
  l.nodes.borrow.options = [...o, { ...o[0], id: 'extra' }];
  assert.ok(codes(l).includes('TOO_MANY_OPTIONS'));
});

test('missing English or Hindi text', () => {
  const l = clone();
  l.nodes.start.message.hi = '';
  l.nodes.start.options[0].text = { en: 'Only English' };
  const errs = validateLesson(l).errors.filter((e) => e.code === 'MISSING_TEXT');
  assert.ok(errs.length >= 2);
});

test('missing explanation', () => {
  const l = clone();
  delete l.nodes.start.options[1].explanation;
  assert.ok(codes(l).includes('MISSING_EXPLANATION'));
});

test('missing completion node', () => {
  const l = clone();
  for (const n of Object.values(l.nodes)) delete n.end;
  assert.ok(codes(l).includes('MISSING_COMPLETION'));
});

test('end node needs a takeaway', () => {
  const l = clone();
  delete l.nodes.end_good.takeaway;
  assert.ok(codes(l).includes('MISSING_TEXT'));
});

test('unreachable node', () => {
  const l = clone();
  l.nodes.orphan = { ...l.nodes.end_left, id: 'orphan' };
  const errs = validateLesson(l).errors.filter((e) => e.code === 'UNREACHABLE');
  assert.deepEqual(errs.map((e) => e.nodeId), ['orphan']);
});

test('reachable node trapped in a loop with no way to finish', () => {
  const l = clone();
  l.nodes.wander.options.forEach((o) => (o.next = 'wander'));
  assert.ok(codes(l).includes('NO_PATH_TO_END'));
});

test('duplicate option ids and non-object input', () => {
  const l = clone();
  l.nodes.start.options[1].id = l.nodes.start.options[0].id;
  assert.ok(codes(l).includes('DUPLICATE_OPTION_ID'));
  assert.ok(codes(null).includes('INVALID_LESSON'));
});
