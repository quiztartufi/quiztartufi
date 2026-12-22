// Quando chiedere la recensione. Solo nei momenti buoni, mai dopo una prova andata male o a metà di una domanda.
// Google non permette di chiedere prima "ti piace l'app?" e mostra la sua finestra al massimo circa una volta al mese.
export const REVIEW_PAUSE_DAYS = 30;

// Minuti di uso dell'app che servono in ciascun momento
const MINUTES = {
  exam: 0, // prova d'esame superata
  practice: 5, // allenamento finito con quasi tutte le risposte giuste
  home: 20, // ritorno alla pagina iniziale dopo aver studiato
};

export const isGoodPractice = (right, total) => total >= 5 && right / total >= 0.8;

export function shouldAskForReview(moment, { secondsUsed, reviewAskedAt }, now = Date.now()) {
  if (now - reviewAskedAt < REVIEW_PAUSE_DAYS * 24 * 60 * 60 * 1000) return false;
  return secondsUsed >= MINUTES[moment] * 60;
}
