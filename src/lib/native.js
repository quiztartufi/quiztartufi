import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { AppReview } from '@capawesome/capacitor-app-review';
import { getState, update } from './store';

export const isNative = Capacitor.isNativePlatform();
const PLAY_URL = 'https://play.google.com/store/apps/details?id=it.quiztartufitoscana.app';
const REVIEW_PAUSE_DAYS = 60;

// Finestra ufficiale di Google Play per le stelline, senza uscire dall'app.
// Google decide da solo se mostrarla e quante volte: per questo non va legata a un pulsante.
export async function maybeAskForReview() {
  if (!isNative) return;
  const last = getState().reviewAskedAt || 0;
  if (Date.now() - last < REVIEW_PAUSE_DAYS * 24 * 60 * 60 * 1000) return;
  update(() => ({ reviewAskedAt: Date.now() }));
  try {
    await AppReview.requestReview();
  } catch {
    // nessun problema se Google non la mostra
  }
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
