import { useSyncExternalStore } from 'react';

// Tutto quello che l'app ricorda, salvato sul telefono (nessun dato esce dal dispositivo)
const KEY = 'quiztartufi.v1';
const DEFAULTS = {
  timer: false, // cronometro della simulazione
  showAnswers: false, // in Studio: mostra subito le risposte
  results: {}, // ultimo esito per domanda: { "A-1": true | false }
  history: [], // simulazioni d'esame: { at, errors, passed }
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

export function getState() {
  return state;
}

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

export function useStore() {
  return useSyncExternalStore(subscribe, getState, getState);
}

export function recordAnswers(questions, answers) {
  update((s) => {
    const results = { ...s.results };
    for (const q of questions) {
      if (answers[q.id]) results[q.id] = answers[q.id] === q.correct;
    }
    return { results };
  });
}

export function markQuestion(id, known) {
  update((s) => ({ results: { ...s.results, [id]: known } }));
}

export function addExamToHistory(score) {
  update((s) => ({
    history: [{ at: Date.now(), errors: score.errors, passed: score.passed }, ...s.history].slice(0, 20),
  }));
}

export const wrongIds = (s) => Object.keys(s.results).filter((id) => s.results[id] === false);

export function sectionProgress(s, section) {
  let right = 0;
  let seen = 0;
  for (const q of section.questions) {
    if (q.id in s.results) {
      seen++;
      if (s.results[q.id]) right++;
    }
  }
  return { right, seen, total: section.questions.length };
}
