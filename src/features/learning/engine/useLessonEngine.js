// Thin React wrapper around lessonEngine.js. All branching lives in the engine;
// this hook only holds state, persists it, and exposes simple handlers.
// Map the returned values onto ChatMessage / ResponseOptions / LessonProgress / LessonResult.
//
// Use a NEW storage key for engine state (e.g. "safesandbox.lesson.<id>.v1") so
// existing LocalStorage progress keys keep working untouched.

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  advance,
  calculateResult,
  createState,
  getAvailableOptions,
  getCurrentNode,
  getFeedback,
  getProgress,
  isComplete,
  restoreState,
  selectOption,
} from './lessonEngine.js';

function readSaved(storageKey) {
  if (!storageKey) return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useLessonEngine(lesson, { storageKey } = {}) {
  const [state, setState] = useState(() => restoreState(lesson, readSaved(storageKey)));

  useEffect(() => {
    if (!storageKey) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [state, storageKey]);

  // Functional updates keep a rapid double click from submitting twice.
  const choose = useCallback((optionId) => setState((s) => selectOption(lesson, s, optionId)), [lesson]);
  const next = useCallback(() => setState((s) => advance(lesson, s)), [lesson]);
  const retry = useCallback(() => setState(createState(lesson)), [lesson]);

  return useMemo(
    () => ({
      state,
      node: getCurrentNode(lesson, state),
      options: getAvailableOptions(lesson, state),
      feedback: getFeedback(lesson, state),
      progress: getProgress(lesson, state),
      complete: isComplete(lesson, state),
      result: isComplete(lesson, state) ? calculateResult(lesson, state) : null,
      choose,
      next,
      retry,
    }),
    [lesson, state, choose, next, retry],
  );
}

export default useLessonEngine;
