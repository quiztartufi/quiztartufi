// Regole del quiz, senza dipendenze dall'interfaccia (vedi test/quiz.test.js)

// "30 minuti, 30 domande, almeno 26 risposte giuste": regione.toscana.it, pagina "Esami di idoneità"
export const EXAM_SIZE = 30;
export const EXAM_MINUTES = 30;
export const EXAM_MIN_CORRECT = 26;
export const PRACTICE_SIZE = 10;

// Nomi brevi degli argomenti, solo per i menu
const SECTION_NAMES = {
  A: 'Ecologia dei tartufi',
  B: 'Tartuficoltura',
  C: 'Leggi e regolamento',
  D: 'Legislazione alimentare',
  E: 'Cane da tartufo',
  F: 'Funghi',
  SELV: 'Boschi e piante',
};

// Legge quizData.json così com'è. "n" identifica la domanda, per esempio "A-12"; "correct" è la posizione della risposta giusta.
export const readSections = (data) =>
  Object.entries(data).map(([code, { title, questions }]) => {
    const name = SECTION_NAMES[code] ?? title;
    return {
      code,
      name,
      questions: Object.entries(questions).map(([number, q]) => ({
        n: `${code}-${number}`,
        section: name,
        text: q.text.trim(),
        options: Object.values(q.options).map((o) => o.trim()),
        correct: Object.keys(q.options).indexOf(q.correctAnswer),
      })),
    };
  });

export function shuffle(list, random = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const pickExam = (questions, random) => shuffle(questions, random).slice(0, EXAM_SIZE);

// Per allenarsi: prima le domande mai viste, poi quelle sbagliate, infine quelle già sapute
export function pickPractice(questions, results, random) {
  const rank = (q) => (results[q.n] === undefined ? 0 : results[q.n] ? 2 : 1);
  return shuffle(questions, random)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, PRACTICE_SIZE);
}

// answers: { [n della domanda]: indice della risposta scelta }
export function score(questions, answers) {
  const wrong = questions.filter((q) => answers[q.n] !== q.correct);
  const correct = questions.length - wrong.length;
  return { total: questions.length, correct, wrong, passed: correct >= EXAM_MIN_CORRECT };
}

export const countRight = (questions, results) => questions.filter((q) => results[q.n]).length;

export function formatTime(seconds) {
  const s = Math.max(0, seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Ricerca senza badare a maiuscole, accenti e tipo di apostrofo
const plain = (t) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’`]/g, "'")
    .toLowerCase();

export function search(questions, term) {
  const words = plain(term).split(/\s+/).filter(Boolean);
  if (plain(term).trim().length < 2) return [];
  return questions.filter((q) => {
    const text = plain([q.text, ...q.options].join(' '));
    return words.every((w) => text.includes(w));
  });
}
