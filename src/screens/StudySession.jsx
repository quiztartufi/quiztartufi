import { useState } from 'react';
import { Check } from 'lucide-react';
import { ALL_QUESTIONS, getQuestion, getSection } from '../lib/data';
import { getState, markQuestion, update, useStore, wrongIds } from '../lib/store';
import { Card, CloseButton, FooterBar, PrimaryButton, Screen, SecondaryButton, Switch, TopBar, useNav } from '../components/ui';

function pickQuestions(source, section) {
  if (source === 'errors') {
    const ids = wrongIds(getState()).map(getQuestion).filter(Boolean);
    return section ? ids.filter((q) => q.section === section) : ids;
  }
  if (source === 'all') return ALL_QUESTIONS;
  return getSection(source).questions;
}

export default function StudySession({ source, section }) {
  const nav = useNav();
  const s = useStore();
  // La lista resta la stessa per tutta la sessione, anche se intanto si segnano domande come "sapute"
  const [questions] = useState(() => pickQuestions(source, section));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [known, setKnown] = useState(0);
  const done = index >= questions.length;
  const q = questions[index];
  const open = s.showAnswers || revealed;

  const title =
    source === 'errors' ? 'I miei errori' : source === 'all' ? 'Tutti gli argomenti' : getSection(source).name;

  const go = (i) => {
    setIndex(i);
    setRevealed(false);
  };
  const answer = (isKnown) => {
    markQuestion(q.id, isKnown);
    if (isKnown) setKnown((k) => k + 1);
    go(index + 1);
  };

  const header = (
    <TopBar>
      <CloseButton label="Chiudi" onClick={() => nav.pop()} />
    </TopBar>
  );

  if (done || !q) {
    return (
      <Screen header={header} className="flex flex-col items-center gap-4 pt-16 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest-tint text-forest">
          <Check className="h-9 w-9" strokeWidth={2.6} aria-hidden="true" />
        </span>
        <h1 className="font-display text-[28px] font-bold">
          {questions.length ? 'Ripasso finito!' : 'Nessuna domanda da ripassare'}
        </h1>
        {questions.length > 0 && !s.showAnswers && (
          <p className="text-lg text-ink-2">
            Ne sapevi {known} su {questions.length}.
          </p>
        )}
        <div className="mt-4 flex w-full flex-col gap-3">
          {questions.length > 0 && <PrimaryButton onClick={() => go(0)}>Ricomincia</PrimaryButton>}
          <SecondaryButton onClick={() => nav.pop()}>Chiudi</SecondaryButton>
        </div>
      </Screen>
    );
  }

  const footer = (
    <FooterBar>
      <SecondaryButton className="flex-1" onClick={() => go(index - 1)} disabled={index === 0}>
        Indietro
      </SecondaryButton>
      <SecondaryButton className="flex-1" onClick={() => go(index + 1)}>
        Avanti
      </SecondaryButton>
    </FooterBar>
  );

  return (
    <Screen header={header} footer={footer} className="flex flex-col gap-4 pt-3">
      <div className="flex flex-col px-1">
        <h1 className="font-display text-2xl leading-tight font-bold">{title}</h1>
        <span className="text-base text-muted">
          Domanda {index + 1} di {questions.length}
        </span>
      </div>
      <div className="px-1">
        <Switch checked={s.showAnswers} onChange={(v) => update(() => ({ showAnswers: v }))} label="Mostra subito le risposte" />
      </div>

      <Card key={q.id} className="flex flex-col gap-3.5 px-4 py-5">
        {source !== q.section && <span className="text-[15px] font-semibold text-truffle">{getSection(q.section).short}</span>}
        <h2 className="text-[22px] leading-snug font-semibold">{q.text}</h2>
        {q.image && <img src={q.image} alt="" className="max-w-full rounded-xl" />}
        <div className="flex flex-col gap-2.5">
          {q.options.map((o) => {
            const right = open && o.key === q.correct;
            return (
              <div
                key={o.key}
                className={`flex min-h-[60px] items-center gap-3 rounded-2xl border-[3px] px-3 py-2.5 ${
                  right ? 'border-forest bg-forest-soft' : 'border-[#EEEAE3] bg-[#FAF9F6]'
                }`}
              >
                <span
                  className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-base font-bold ${
                    right ? 'bg-forest text-white' : 'bg-[#F1EFEA] text-ink-2'
                  }`}
                >
                  {o.label}
                </span>
                <span className={`flex-1 text-lg leading-snug ${right ? 'font-semibold' : ''}`}>{o.text}</span>
                {right && <span className="flex-none text-[15px] font-bold text-forest-dark">Giusta</span>}
              </div>
            );
          })}
        </div>
      </Card>

      {!open && (
        <PrimaryButton className="h-[60px]" onClick={() => setRevealed(true)}>
          Mostra la risposta giusta
        </PrimaryButton>
      )}
      {revealed && !s.showAnswers && (
        <div className="flex flex-col gap-2">
          <span className="px-1 text-lg font-semibold">La sapevi?</span>
          <div className="grid grid-cols-2 gap-3">
            <SecondaryButton onClick={() => answer(false)}>Da ripassare</SecondaryButton>
            <PrimaryButton onClick={() => answer(true)}>Sì, la sapevo</PrimaryButton>
          </div>
        </div>
      )}
    </Screen>
  );
}
