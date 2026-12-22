import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { AppReview } from '@capawesome/capacitor-app-review';
import { shouldAskForReview } from './review';
import { getState, update } from './store';

export const isNative = Capacitor.isNativePlatform();
const PLAY_URL = 'https://play.google.com/store/apps/details?id=it.quiztartufitoscana.app';
const REVIEW_DELAY = 1500; // lascia il tempo di vedere la schermata prima della finestra di Google
let asking = false;

// Finestra ufficiale di Google Play per le stelline, senza uscire dall'app.
// Google decide da solo se mostrarla e quante volte: per questo non va legata a un pulsante.
async function askForReview(moment) {
  if (!isNative || asking || !shouldAskForReview(moment, getState())) return;
  asking = true;
  try {
    await AppReview.requestReview();
    update(() => ({ reviewAskedAt: Date.now() }));
  } catch {
    // per esempio manca internet: si riprova al prossimo momento buono
  }
  asking = false;
}

// Da usare in useEffect: se intanto si cambia schermata, la richiesta si annulla
export function askForReviewSoon(moment) {
  const id = setTimeout(askForReview, REVIEW_DELAY, moment);
  return () => clearTimeout(id);
}

// Collegamento fisso "Lascia una recensione": apre la pagina dell'app sul Play Store
export async function openStorePage() {
  if (isNative) {
    try {
      await AppReview.openAppStore();
      return;
    } catch {
      // se fallisce, proviamo con il link normale
    }
  }
  window.open(PLAY_URL, '_blank', 'noopener');
}

// Tasto "Indietro" di Android: torna alla schermata precedente invece di chiudere l'app
export function onAndroidBack(handler) {
  if (!isNative) return () => {};
  const sub = App.addListener('backButton', () => {
    if (!handler()) App.exitApp();
  });
  return () => {
    sub.then((s) => s.remove());
  };
}
