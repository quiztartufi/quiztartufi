// Fonti ufficiali citate nell'app e nella descrizione sul Play Store.
// Google chiede link funzionanti: controllarli prima di ogni aggiornamento.
export const DECREE = {
  title: 'Domande e risposte d’esame',
  detail: 'Decreto n. 12918 del 13 giugno 2025',
  site: 'regione.toscana.it',
  url: 'https://www.regione.toscana.it/-/esami-di-idoneita',
};

// Il documento con il testo di tutte le domande (Allegato B del decreto)
export const QUESTIONS_PDF = 'https://www301.regione.toscana.it/bancadati/atti/Contenuto.xml?id=5471993&nomeFile=Decreto+n.12918+del+13-06-2025-+Allegato+B+';

const LR36 = {
  title: 'Legge regionale 36/2023',
  detail: 'Cerca, raccolta e coltivazione del tartufo',
  site: 'raccoltanormativa.consiglio.regione.toscana.it',
  url: 'https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2023-08-02;36',
};
const REG2R = {
  title: 'Regolamento 2/R del 2025',
  detail: 'Attuazione della legge regionale 36/2023',
  site: 'regione.toscana.it',
  url: 'https://www.regione.toscana.it/-/cerca-e-raccolta-tartufi',
};
const L752 = {
  title: 'Legge 752/1985',
  detail: 'Norma nazionale sui tartufi',
  site: 'normattiva.it',
  url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1985-12-16;752',
};
const L283 = {
  title: 'Legge 283/1962',
  detail: 'Igiene degli alimenti',
  site: 'normattiva.it',
  url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1962-04-30;283',
};
const CE852 = {
  title: 'Regolamento CE 852/2004',
  detail: 'Igiene dei prodotti alimentari',
  site: 'eur-lex.europa.eu',
  url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32004R0852',
};
const CE178 = {
  title: 'Regolamento CE 178/2002',
  detail: 'Sicurezza e rintracciabilità degli alimenti',
  site: 'eur-lex.europa.eu',
  url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32002R0178',
};
const LR59 = {
  title: 'Legge regionale 59/2009',
  detail: 'Tutela degli animali',
  site: 'raccoltanormativa.consiglio.regione.toscana.it',
  url: 'https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2009-10-20;59',
};
const LR39 = {
  title: 'Legge regionale 39/2000',
  detail: 'Legge forestale della Toscana',
  site: 'raccoltanormativa.consiglio.regione.toscana.it',
  url: 'https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2000-03-21;39',
};

export const SOURCES = [DECREE, LR36, REG2R, L752, L283, CE852, CE178, LR59, LR39];

// Le norme da cui dipendono le domande di ogni argomento
export const SECTION_SOURCES = {
  A: [L752],
  B: [LR36, REG2R],
  C: [LR36, REG2R, L752],
  D: [L283, CE852, CE178],
  E: [LR59],
  F1: [LR39],
  F2: [],
};
