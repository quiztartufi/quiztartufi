import quizData from '../data/quizData.json';

// Immagini delle domande (campo "image" nel file dei dati, es. "c_36.png")
const IMAGES = Object.fromEntries(
  Object.entries(import.meta.glob('../assets/images/*', { eager: true, query: '?url', import: 'default' })).map(([path, url]) => [
    path.split('/').pop(),
    url,
  ]),
);

// Nomi leggibili delle sezioni (nel file dei dati ci sono solo codici e titoli tecnici)
const SECTION_INFO = {
  A: { name: 'Ecologia dei tartufi', short: 'Ecologia', badge: 'A' },
  B: { name: 'Tartuficoltura', short: 'Tartuficoltura', badge: 'B' },
  C: { name: 'Normativa: L.R. 36/23 e L. 752/85', short: 'Normativa', badge: 'C' },
  D: { name: 'Legislazione alimentare', short: 'Legislazione alimentare', badge: 'D' },
  E: { name: 'Benessere animale', short: 'Benessere animale', badge: 'E' },
  F: { name: 'Biologia dei funghi', short: 'Funghi', badge: 'F' },
  SELV: { name: 'Selvicoltura e botanica', short: 'Selvicoltura', badge: 'S' },
};

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export const EXAM_SIZE = 30;
export const EXAM_MAX_ERRORS = 4;
export const EXAM_MINUTES = 30;

export const SECTIONS = Object.keys(quizData).map((code) => {
  const info = SECTION_INFO[code] ?? { name: quizData[code].title, short: quizData[code].title, badge: code.slice(0, 1) };
  const questions = Object.entries(quizData[code].questions).map(([n, q]) => ({
    id: `${code}-${n}`,
    section: code,
    number: Number(n),
    text: q.text.trim(),
    // la lettera mostrata segue la posizione (A, B, C), anche se nel file le chiavi sono diverse (es. d, e, f)
    options: Object.entries(q.options).map(([key, text], i) => ({ key, label: LETTERS[i], text: String(text).trim() })),
    correct: q.correctAnswer,
    correctLabel: LETTERS[Object.keys(q.options).indexOf(q.correctAnswer)],
    image: q.image ? (IMAGES[q.image] ?? null) : null,
  }));
  return { code, ...info, questions };
});

export const ALL_QUESTIONS = SECTIONS.flatMap((s) => s.questions);
const BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

export const getSection = (code) => SECTIONS.find((s) => s.code === code);
export const getQuestion = (id) => BY_ID.get(id);

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const newExamQuestions = () => shuffle(ALL_QUESTIONS).slice(0, EXAM_SIZE);

// Stesso criterio dell'esame (4 errori su 30), in proporzione al numero di domande
export const maxErrorsFor = (count) => (count === EXAM_SIZE ? EXAM_MAX_ERRORS : Math.ceil(count * (EXAM_MAX_ERRORS / EXAM_SIZE)));

export function scoreQuiz(questions, answers) {
  let correct = 0;
  let wrong = 0;
  let empty = 0;
  for (const q of questions) {
    const a = answers[q.id];
    if (!a) empty++;
    else if (a === q.correct) correct++;
    else wrong++;
  }
  const errors = wrong + empty;
  const maxErrors = maxErrorsFor(questions.length);
  return { total: questions.length, correct, wrong, empty, errors, maxErrors, passed: errors <= maxErrors };
}

export function searchQuestions(term) {
  const t = term.trim().toLowerCase();
  if (t.length < 2) return [];
  return ALL_QUESTIONS.filter(
    (q) => q.text.toLowerCase().includes(t) || q.options.some((o) => o.text.toLowerCase().includes(t)),
  );
}

