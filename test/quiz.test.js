import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { countRight, formatTime, pickExam, pickPractice, score, search } from '../src/lib/quiz.js';
import { isGoodPractice, shouldAskForReview } from '../src/lib/review.js';
import { SOURCES } from '../src/data/sources.js';

const data = JSON.parse(readFileSync(new URL('../src/data/questions.json', import.meta.url)));
const all = data.sections.flatMap((s) => s.questions);
const byN = (n) => all.find((q) => q.n === n);

test('le domande sono le 318 del decreto 12918/2025, divise come nell’Allegato A', () => {
  assert.deepEqual(all.map((q) => q.n), Array.from({ length: 318 }, (_, i) => i + 1));
  assert.deepEqual(data.sections.map((s) => [s.code, s.questions.length]), [
    ['A', 38], ['B', 36], ['C', 86], ['D', 38], ['E', 40], ['F1', 40], ['F2', 40],
  ]);
});

test('ogni domanda ha tre risposte diverse e una sola giusta', () => {
  for (const q of all) {
    assert.equal(q.options.length, 3, `domanda ${q.n}`);
    assert.equal(new Set(q.options).size, 3, `domanda ${q.n}`);
    assert.ok([0, 1, 2].includes(q.correct), `domanda ${q.n}`);
    for (const t of [q.text, ...q.options]) assert.ok(t && t === t.trim() && !/\s\s/.test(t), `domanda ${q.n}: ${t}`);
  }
});

test('risposte dell’Allegato C a campione, comprese quelle corrette in questa versione', () => {
  assert.equal(byN(1).correct, 2);
  assert.equal(byN(128).correct, 0);
  assert.equal(byN(247).options[byN(247).correct], 'Si');
  assert.equal(byN(318).correct, 2);
});

test('domanda 36: marzuolo e bianchetto sono lo stesso tartufo (nel decreto c’è scritto per errore bianco pregiato)', () => {
  const q = byN(36);
  assert.match(q.text, /bianchetto \(Tuber albidum Pico\)/);
  assert.match(q.options[q.correct], /stesso tartufo/);
  assert.equal(q.options.filter((o) => /stesso tartufo/.test(o)).length, 1);
});

test('la prova ha 30 domande diverse e si passa con 26 giuste', () => {
  const exam = pickExam(all);
  assert.equal(new Set(exam.map((q) => q.n)).size, 30);
  const answers = Object.fromEntries(exam.map((q) => [q.n, q.correct]));
  assert.deepEqual({ ...score(exam, answers), wrong: 0 }, { total: 30, correct: 30, wrong: 0, passed: true });
  for (const q of exam.slice(0, 4)) delete answers[q.n];
  assert.equal(score(exam, answers).correct, 26);
  assert.equal(score(exam, answers).passed, true);
  answers[exam[4].n] = (exam[4].correct + 1) % 3;
  assert.equal(score(exam, answers).correct, 25);
  assert.equal(score(exam, answers).passed, false);
});

test('l’allenamento propone prima le domande nuove, poi quelle sbagliate', () => {
  const qs = all.slice(0, 12);
  const results = Object.fromEntries(qs.map((q, i) => [q.n, i < 5]));
  delete results[qs[11].n];
  const picked = pickPractice(qs, results);
  assert.equal(picked.length, 10);
  assert.equal(picked[0].n, qs[11].n);
  assert.ok(picked.slice(1, 7).every((q) => results[q.n] === false));
  assert.equal(countRight(qs, results), 5);
});

test('ricerca e tempo', () => {
  assert.ok(search(all, 'SCORZONE').length > 3);
  assert.ok(search(all, "l'uncinato").length > 0);
  assert.equal(search(all, 'x').length, 0);
  assert.equal(formatTime(1800), '30:00');
  assert.equal(formatTime(65), '1:05');
  assert.equal(formatTime(-3), '0:00');
});

test('le fonti sono siti ufficiali in https', () => {
  const official = /^https:\/\/([\w-]+\.)*(regione\.toscana\.it|normattiva\.it|europa\.eu)\//;
  for (const s of SOURCES) assert.match(s.url, official);
});

test('la recensione si chiede nei momenti buoni e non più di una volta al mese', () => {
  const now = Date.UTC(2026, 11, 22);
  const day = 24 * 60 * 60 * 1000;
  const ask = (moment, minutes, reviewAskedAt = 0) => shouldAskForReview(moment, { secondsUsed: minutes * 60, reviewAskedAt }, now);
  assert.equal(ask('exam', 0), true);
  assert.equal(ask('practice', 4), false);
  assert.equal(ask('practice', 5), true);
  assert.equal(ask('home', 19), false);
  assert.equal(ask('home', 20), true);
  assert.equal(ask('exam', 60, now - 29 * day), false);
  assert.equal(ask('exam', 60, now - 31 * day), true);
  assert.equal(isGoodPractice(8, 10), true);
  assert.equal(isGoodPractice(7, 10), false);
  assert.equal(isGoodPractice(2, 2), false);
});
