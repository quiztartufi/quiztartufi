import data from '../data/quizData.json';
import { readSections } from './quiz';

// Domande e risposte sono quelle di quizData.json, controllate a mano una per una: qui non si modifica niente.
export const SECTIONS = readSections(data);
export const ALL_QUESTIONS = SECTIONS.flatMap((s) => s.questions);

const BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.n, q]));
export const getQuestions = (ids) => ids.map((n) => BY_ID.get(n)).filter(Boolean);
export const getSection = (code) => SECTIONS.find((s) => s.code === code);
