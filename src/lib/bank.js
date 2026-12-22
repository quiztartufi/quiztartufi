import data from '../data/questions.json';

// Le 318 domande dell'elenco della Regione Toscana. "n" è il numero della domanda nel documento originale.
export const SECTIONS = data.sections.map((s) => ({
  ...s,
  questions: s.questions.map((q) => ({ ...q, section: s.name })),
}));
export const ALL_QUESTIONS = SECTIONS.flatMap((s) => s.questions);

const BY_NUMBER = new Map(ALL_QUESTIONS.map((q) => [q.n, q]));
export const getQuestions = (numbers) => numbers.map((n) => BY_NUMBER.get(n)).filter(Boolean);
export const getSection = (code) => SECTIONS.find((s) => s.code === code);
