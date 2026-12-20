// Pure validation of a branching lesson definition. No React, no I/O.
// Returns { valid, errors: [{ code, nodeId, message }] }.

const REQUIRED_LANGS = ['en', 'hi'];
const MIN_OPTIONS = 2;
const MAX_OPTIONS = 3;

const hasText = (t) =>
  !!t &&
  typeof t === 'object' &&
  REQUIRED_LANGS.every((l) => typeof t[l] === 'string' && t[l].trim() !== '');

export function validateLesson(lesson) {
  const errors = [];
  const add = (code, nodeId, message) =>
    errors.push({ code, nodeId: nodeId ?? null, message });
  const done = () => ({ valid: errors.length === 0, errors });

  if (!lesson || typeof lesson !== 'object' || !lesson.nodes || typeof lesson.nodes !== 'object') {
    add('INVALID_LESSON', null, 'Lesson must be an object with a "nodes" map.');
    return done();
  }

  const nodes = lesson.nodes;
  const ids = Object.keys(nodes);

  if (!lesson.id || typeof lesson.id !== 'string') add('MISSING_ID', null, 'Lesson id is missing.');
  if (!hasText(lesson.title)) add('MISSING_TEXT', null, 'Lesson title needs English and Hindi text.');

  if (!lesson.startNode) {
    add('MISSING_START', null, 'Lesson has no startNode.');
  } else if (!nodes[lesson.startNode]) {
    add('START_NODE_NOT_FOUND', lesson.startNode, `startNode "${lesson.startNode}" does not exist.`);
  }

  const endIds = ids.filter((id) => nodes[id] && nodes[id].end === true);
  if (endIds.length === 0) add('MISSING_COMPLETION', null, 'Lesson has no completion (end) node.');

  const edges = {}; // id -> array of valid next ids
  for (const id of ids) {
    const node = nodes[id];
    edges[id] = [];
    if (!node || typeof node !== 'object') {
      add('INVALID_NODE', id, `Node "${id}" is not an object.`);
      continue;
    }
    if (node.id !== id) add('NODE_ID_MISMATCH', id, `Node key "${id}" does not match its id "${node.id}".`);
    if (!hasText(node.message)) add('MISSING_TEXT', id, `Node "${id}" message needs English and Hindi text.`);

    if (node.end === true) {
      if (!hasText(node.takeaway)) add('MISSING_TEXT', id, `End node "${id}" needs a takeaway in English and Hindi.`);
      continue;
    }

    const options = node.options;
    if (!Array.isArray(options) || options.length < MIN_OPTIONS) {
      add('MISSING_OPTIONS', id, `Node "${id}" needs at least ${MIN_OPTIONS} response options.`);
    } else if (options.length > MAX_OPTIONS) {
      add('TOO_MANY_OPTIONS', id, `Node "${id}" has more than ${MAX_OPTIONS} response options.`);
    }
    if (!Array.isArray(options)) continue;

    const seen = new Set();
    for (const opt of options) {
      const label = `${id}/${opt && opt.id ? opt.id : '?'}`;
      if (!opt || !opt.id) add('MISSING_OPTION_ID', id, `An option in "${id}" has no id.`);
      else if (seen.has(opt.id)) add('DUPLICATE_OPTION_ID', id, `Duplicate option id "${opt.id}" in "${id}".`);
      else seen.add(opt.id);
      if (!opt) continue;
      if (!hasText(opt.text)) add('MISSING_TEXT', id, `Option ${label} needs English and Hindi text.`);
      if (!hasText(opt.explanation)) add('MISSING_EXPLANATION', id, `Option ${label} needs an explanation in English and Hindi.`);
      if (opt.tip !== undefined && !hasText(opt.tip)) add('MISSING_TEXT', id, `Option ${label} tip needs English and Hindi text.`);
      if (!opt.next || !nodes[opt.next]) {
        add('BROKEN_REFERENCE', id, `Option ${label} points to missing node "${opt.next}".`);
      } else {
        edges[id].push(opt.next);
      }
    }
    if (node.tip !== undefined && !hasText(node.tip)) add('MISSING_TEXT', id, `Node "${id}" tip needs English and Hindi text.`);
  }

  // Reachability from the start node.
  if (lesson.startNode && nodes[lesson.startNode]) {
    const reachable = new Set([lesson.startNode]);
    const queue = [lesson.startNode];
    while (queue.length) {
      const cur = queue.shift();
      for (const nxt of edges[cur] || []) {
        if (!reachable.has(nxt)) {
          reachable.add(nxt);
          queue.push(nxt);
        }
      }
    }
    for (const id of ids) {
      if (!reachable.has(id)) add('UNREACHABLE', id, `Node "${id}" cannot be reached from the start node.`);
    }

    // Every reachable node must be able to reach an end node.
    if (endIds.length) {
      const reverse = {};
      for (const id of ids) for (const nxt of edges[id] || []) (reverse[nxt] ||= []).push(id);
      const canFinish = new Set(endIds);
      const q = [...endIds];
      while (q.length) {
        const cur = q.shift();
        for (const prev of reverse[cur] || []) {
          if (!canFinish.has(prev)) {
            canFinish.add(prev);
            q.push(prev);
          }
        }
      }
      for (const id of reachable) {
        if (!canFinish.has(id)) add('NO_PATH_TO_END', id, `Node "${id}" cannot reach any completion node.`);
      }
    }
  }

  return done();
}

export default validateLesson;
