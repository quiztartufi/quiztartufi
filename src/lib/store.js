import { useSyncExternalStore } from 'react';

// Tutto quello che l'app ricorda, salvato solo sul telefono
const KEY = 'quiztartufi.v4';
const DEFAULTS = {
  results: {}, // ultima risposta per numero di domanda: { 'A-12': true }
  exam: null, // prova in corso: { numbers, answers, index, left } (left = secondi rimasti, null senza tempo)
  lastExam: null, // { at, correct, passed }
  secondsUsed: 0, // tempo passato con l'app aperta: serve solo a scegliere quando chiedere la recensione
  reviewAskedAt: 0, // ultima volta che è stata chiesta la recensione
};

function load() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return { ...DEFAULTS };
  }
}

let state = load();
const listeners = new Set();

export const getState = () => state;

export function update(fn) {
  state = { ...state, ...fn(state) };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // memoria piena o non disponibile: l'app continua a funzionare senza salvare
  }
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useStore = () => useSyncExternalStore(subscribe, getState);

export const recordAnswer = (n, right) => update((s) => ({ results: { ...s.results, [n]: right } }));

export const startExam = (questions, left) =>
  update(() => ({ exam: { numbers: questions.map((q) => q.n), answers: {}, index: 0, left } }));

export const updateExam = (fn) => update((s) => (s.exam ? { exam: { ...s.exam, ...fn(s.exam) } } : {}));

export const finishExam = (questions, answers, result) =>
  update((s) => ({
    exam: null,
    lastExam: { at: Date.now(), correct: result.correct, passed: result.passed },
    results: {
      ...s.results,
      ...Object.fromEntries(questions.filter((q) => q.n in answers).map((q) => [q.n, answers[q.n] === q.correct])),
    },
  }));
