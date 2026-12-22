# Testi per la scheda del Play Store (versione 3.0)

Google ha rifiutato l'aggiornamento perché mancavano due cose: i link alle fonti ufficiali e l'avviso che l'app non rappresenta un ente pubblico. Le vuole **nella descrizione dello Store**, non solo nell'app: se si carica la nuova versione senza cambiare la descrizione, la rifiuta di nuovo.

## Cosa fare, in ordine

1. Pubblicare la nuova informativa sulla privacy: `npm run deploy`. Quella online oggi dice, sbagliando, che l'app raccoglie la posizione.
2. Creare il file `.aab` seguendo "creare e pubblicare un aggiornamento su Play Store.md". Numero di versione già aggiornato: 3.0 (6).
3. Play Console > **Espandi la base utenti > Presenza nello Store > Scheda dello Store principale**: incollare descrizione breve e completa, sostituire gli screenshot con quelli in `foto/v3.0` e l'immagine in evidenza con `foto/v3.0/immagine-in-evidenza.png`.
4. Play Console > **Contenuti app**: se c'è la dichiarazione "App governative", rispondere che l'app **non** è stata sviluppata da o per conto di un ente governativo.
5. Caricare il file `.aab` in produzione, incollare le note di rilascio e inviare **tutte** le modifiche insieme per la revisione.

Non serve presentare ricorso: il ricorso è per chi ha un'autorizzazione scritta di un ente pubblico.

## Nome dell'app

```
Quiz Tartufi Toscana
```

## Descrizione breve (massimo 80 caratteri)

```
Quiz per l'esame da tartufaio in Toscana. App non ufficiale, con le fonti.
```

## Descrizione completa (massimo 4000 caratteri)

```
APP NON UFFICIALE. Questa app non rappresenta la Regione Toscana né altri enti pubblici o governativi, e non è affiliata, autorizzata o approvata da loro. È un progetto personale, fatto per hobby, per aiutare chi si prepara all'esame. Non permette di iscriversi all'esame né di chiedere il tesserino.

Quiz Tartufi Toscana ti aiuta a studiare per l'esame di idoneità alla cerca e raccolta del tartufo in Toscana.

COSA PUOI FARE
• Prova d'esame: 30 domande in 30 minuti, si passa con almeno 26 risposte giuste. Puoi farla anche senza tempo.
• Allenarti per argomento: ecologia dei tartufi, tartuficoltura, leggi e regolamento, legislazione alimentare, cane da tartufo, boschi e piante, funghi.
• Leggere tutte le domande con la risposta giusta.
• Ripassare le domande che hai sbagliato.
• Cercare una domanda scrivendo una parola.

Scritte grandi, pochi pulsanti, nessuna registrazione e nessuna pubblicità. Le tue risposte restano sul telefono.

FONTI UFFICIALI DELLE INFORMAZIONI
Le 318 domande con le risposte sono quelle dell'elenco pubblicato dalla Regione Toscana (Decreto n. 12918 del 13 giugno 2025):
https://www.regione.toscana.it/-/esami-di-idoneita

Legge regionale 2 agosto 2023, n. 36 (tartufi):
https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2023-08-02;36

Regolamento di attuazione 2/R dell'8 gennaio 2025 e informazioni sulla raccolta:
https://www.regione.toscana.it/-/cerca-e-raccolta-tartufi

Legge 16 dicembre 1985, n. 752 (norma nazionale sui tartufi):
https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1985-12-16;752

Legge 30 aprile 1962, n. 283 (alimenti):
https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1962-04-30;283

Regolamento CE 852/2004 (igiene degli alimenti):
https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32004R0852

Regolamento CE 178/2002 (sicurezza alimentare):
https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32002R0178

Legge regionale 20 ottobre 2009, n. 59 (tutela degli animali):
https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2009-10-20;59

Legge regionale 21 marzo 2000, n. 39 (legge forestale):
https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2000-03-21;39

Gli stessi collegamenti si trovano nell'app, alla voce "Fonti ufficiali". Per informazioni valide a tutti gli effetti consulta sempre i siti ufficiali.

Hai trovato un errore? Scrivi a quiztartufi@outlook.it
```

## Note di rilascio (massimo 500 caratteri)

```
Nuova grafica con scritte più grandi e meno pulsanti.
Domande aggiornate all'elenco della Regione Toscana del 13 giugno 2025 (318 domande), con alcune risposte corrette.
Se esci, la prova resta salvata e puoi riprenderla.
Aggiunti i collegamenti alle fonti ufficiali e l'avviso che l'app non è ufficiale.
```
