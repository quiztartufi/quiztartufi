import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { countRight, formatTime, pickExam, pickPractice, readSections, score, search } from '../src/lib/quiz.js';
import { isGoodPractice, shouldAskForReview } from '../src/lib/review.js';
import { SOURCES } from '../src/data/sources.js';

const data = JSON.parse(readFileSync(new URL('../src/data/quizData.json', import.meta.url)));
const sections = readSections(data);
const all = sections.flatMap((s) => s.questions);

test('ci sono tutte le 318 domande dell’elenco della Regione', () => {
  assert.deepEqual(sections.map((s) => [s.code, s.questions.length]), [
    ['A', 38], ['B', 36], ['C', 86], ['D', 38], ['E', 40], ['SELV', 40], ['F', 40],
  ]);
  assert.equal(new Set(all.map((q) => q.n)).size, 318);
});

test('testi, ordine delle risposte e risposta giusta sono quelli di quizData.json', () => {
  for (const q of all) {
    const [code, number] = q.n.split('-');
    const source = data[code].questions[number];
    assert.equal(q.text, source.text.trim(), q.n);
    assert.deepEqual(q.options, Object.values(source.options).map((o) => o.trim()), q.n);
    assert.equal(q.options[q.correct], source.options[source.correctAnswer].trim(), q.n);
    assert.equal(new Set(q.options).size, 3, q.n);
  }
});

test('le risposte giuste sono quelle dell’Allegato C del decreto 12918/2025', () => {
  const allegatoC = [
    'CABCABABCBBACAABBCACBACACBBBABCACBBABCBAABCCBACAABBCACBABCBACCCBABBCCAABCAABBCAA',
    'BAACAABCABABACBACCBBCBACCABABCBBACACCBCCACABCBBAACACAACBBABABBABACBCCCACCACACBBC',
    'BCCAABBACCBACCCBACBCCACCBACBBAABCABCCBACBACACAABACABBACAABABAACABAACAABABACAABCB',
    'CBABCBCABBABCCCBBCCBCCCACBCCBBBAACCBBCCBCBABCBCABBABCCCBBCCBCCCACBCCBBBAACCBBC',
  ].join('');
  assert.equal(all.map((q) => 'ABC'[q.correct]).join(''), allegatoC);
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
  assert.ok(search(all, 'l’uso').length > 0);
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
