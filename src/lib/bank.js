import data from '../data/quizData.json';
import { readSections } from './quiz';

// Domande e risposte sono in quizData.json, nello stesso ordine dell'elenco della Regione (decreto 12918/2025).
// A parte gli errori di battitura, unica differenza voluta: Ecologia n. 36, dove l'elenco dice per errore "bianco pregiato" invece di "bianchetto".
export const SECTIONS = readSections(data);
export const ALL_QUESTIONS = SECTIONS.flatMap((s) => s.questions);

const BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.n, q]));
export const getQuestions = (ids) => ids.map((n) => BY_ID.get(n)).filter(Boolean);
export const getSection = (code) => SECTIONS.find((s) => s.code === code);
