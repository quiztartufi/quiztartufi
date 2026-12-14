import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Clock, Flag, X } from 'lucide-react';
import { EXAM_MINUTES, getSection, scoreQuiz } from '../lib/data';
import { addExamToHistory, markQuestion, recordAnswers } from '../lib/store';
import DogScene from '../components/DogScene';
import {
  CloseButton,
  ConfirmDialog,
  FooterBar,
  PrimaryButton,
  ProgressBar,
  Screen,
  SecondaryButton,
  TopBar,
  useBackInterceptor,
  useNav,
} from '../components/ui';

const formatTime = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

export default function Quiz({ kind, questions, sectionCode, timer }) {
  const nav = useNav();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flags, setFlags] = useState({});
  const [showList, setShowList] = useState(false);
  const [confirm, setConfirm] = useState(null); // 'exit' | 'submit'
  const [timeLeft, setTimeLeft] = useState(EXAM_MINUTES * 60);

  const q = questions[index];
  const total = questions.length;
  const answered = Object.keys(answers).length;
  const empty = total - answered;
  const isLast = index === total - 1;
  const section = getSection(q.section);
  // Nei quiz per argomento la risposta si vede subito (il cane trova un tartufo o una pigna);
  // nella simulazione d'esame no, come all'esame vero.
  const practice = kind !== 'exam';
  const given = answers[q.id];
  const locked = practice && !!given;
  const gotIt = given === q.correct;

  const finish = useMemo(
    () => (finalAnswers) => {
      const score = scoreQuiz(questions, finalAnswers);
      recordAnswers(questions, finalAnswers);
      if (kind === 'exam') addExamToHistory(score);
      nav.replace('results', { kind, questions, answers: finalAnswers, sectionCode, timer });
    },
    [kind, questions, sectionCode, timer, nav],
  );

  // Cronometro: allo scadere il test viene consegnato
  const answersRef = useRef(answers);
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);
  useEffect(() => {
    if (!timer) return undefined;
    if (timeLeft <= 0) {
      finish(answersRef.current);
      return undefined;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, timeLeft, finish]);

  const exit = () => (answered > 0 ? setConfirm('exit') : nav.pop());
  useBackInterceptor(() => {
    if (confirm) setConfirm(null);
    else if (showList) setShowList(false);
    else exit();
    return true;
  });

  const go = (i) => {
    setIndex(i);
    setShowList(false);
  };
  const submit = () => (empty > 0 ? setConfirm('submit') : finish(answers));

  const header = (
    <>
      <TopBar>
        <CloseButton onClick={exit} />
        <span className="flex-1" />
        {timer && (
          <span
            className={`flex h-12 items-center gap-2 rounded-full border px-4 text-lg font-bold tabular-nums ${
              timeLeft < 300 ? 'border-bad bg-bad-soft text-bad' : 'border-line-2 bg-white'
            }`}
            aria-label={`Tempo rimasto ${Math.floor(timeLeft / 60)} minuti`}
          >
            <Clock className="h-5 w-5" aria-hidden="true" />
            {formatTime(timeLeft)}
          </span>
        )}
      </TopBar>
      <div className="mx-auto w-full max-w-xl px-5 pt-3">
        <div className="flex items-baseline justify-between">
          <span className="text-lg font-bold">
            Domanda {index + 1} di {total}
          </span>
          <button type="button" onClick={() => setShowList(true)} className="min-h-11 text-base font-semibold text-forest underline">
            Elenco domande
          </button>
        </div>
        <ProgressBar value={answered} max={total} />
        <p className="sr-only">
          {answered} risposte date su {total}
        </p>
      </div>
    </>
  );

  const nextButton = isLast ? (
    <PrimaryButton className="flex-[1.3]" onClick={submit}>
      {practice ? 'Vedi i risultati' : 'Consegna'}
    </PrimaryButton>
  ) : (
    <PrimaryButton className="flex-[1.3]" onClick={() => go(index + 1)}>
      Avanti
    </PrimaryButton>
  );

  const footer = locked ? (
    <div className="border-t border-line bg-white" aria-live="polite">
      <div className="mx-auto w-full max-w-xl px-4 pt-2 pb-4">
        <div className="flex items-center gap-3">
          <DogScene key={q.id} found={gotIt ? 'truffle' : 'cone'} width={150} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className={`font-display text-[22px] leading-tight font-bold ${gotIt ? 'text-forest-dark' : 'text-bad'}`}>
              {gotIt ? 'Trovato un tartufo!' : 'Oh no, una pigna!'}
            </span>
            <span className="mt-0.5 text-base leading-snug text-ink-2">
              {gotIt ? 'Risposta giusta.' : `La risposta giusta è la ${q.correctLabel}.`}
            </span>
          </div>
        </div>
        <div className="mt-2 flex gap-3">
          <SecondaryButton className="flex-1" onClick={() => go(index - 1)} disabled={index === 0}>
            Indietro
          </SecondaryButton>
          {nextButton}
        </div>
      </div>
    </div>
  ) : (
    <FooterBar>
      <SecondaryButton className="flex-1" onClick={() => go(index - 1)} disabled={index === 0}>
        Indietro
      </SecondaryButton>
      {nextButton}
    </FooterBar>
  );

  return (
    <Screen header={header} footer={footer} className="pt-5">
      <div key={q.id} className="flex flex-col gap-4">
        {kind === 'exam' && (
          <span className="self-start rounded-full bg-truffle-soft px-3 py-1 text-[15px] font-semibold text-truffle">{section.name}</span>
        )}
        <h1 className="text-[22px] leading-snug font-semibold">{q.text}</h1>
        {q.image && <img src={q.image} alt="" className="max-w-full rounded-xl" />}
        <div role="radiogroup" aria-label="Risposte" className="mt-1 flex flex-col gap-3">
          {q.options.map((o) => {
            const on = given === o.key;
            const isRight = locked && o.key === q.correct;
            const isWrong = locked && on && o.key !== q.correct;
            const box = isRight
              ? 'border-forest bg-forest-soft'
              : isWrong
                ? 'border-bad bg-bad-soft'
                : on
                  ? 'border-forest bg-forest-soft'
                  : locked
                    ? 'border-line bg-white opacity-60'
                    : 'border-line bg-white active:bg-ground';
            const badge = isRight || (on && !locked) ? 'bg-forest text-white' : isWrong ? 'bg-bad text-white' : 'bg-[#F1EFEA] text-ink-2';
            return (
              <button
                key={o.key}
                type="button"
                role="radio"
                aria-checked={on}
                aria-disabled={locked}
                onClick={() => {
                  if (locked) return;
                  setAnswers((a) => ({ ...a, [q.id]: o.key }));
                  // nei quiz per argomento il progresso si salva subito, anche se poi si esce a metà
                  if (practice) markQuestion(q.id, o.key === q.correct);
                }}
                className={`flex min-h-[72px] w-full items-center gap-3 rounded-2xl border-[3px] px-3.5 py-3 text-left text-lg leading-snug font-medium ${box}`}
              >
                <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-[17px] font-bold ${badge}`}>
                  {isRight ? (
                    <Check className="h-5 w-5" strokeWidth={3} aria-label="Giusta" />
                  ) : isWrong ? (
                    <X className="h-5 w-5" strokeWidth={3} aria-label="Sbagliata" />
                  ) : (
                    o.label
                  )}
                </span>
                <span className="flex-1">{o.text}</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-pressed={!!flags[q.id]}
          onClick={() => setFlags((f) => ({ ...f, [q.id]: !f[q.id] }))}
          className={`flex min-h-12 items-center gap-2 self-start px-1 text-base font-semibold ${flags[q.id] ? 'text-[#A15C00]' : 'text-ink-2'}`}
        >
          <Flag className="h-5 w-5" fill={flags[q.id] ? '#E8A33D' : 'none'} aria-hidden="true" />
          {flags[q.id] ? 'Segnata da rivedere' : 'Segna da rivedere'}
        </button>
      </div>

      {showList && (
        <QuestionList
          questions={questions}
          answers={answers}
          flags={flags}
          current={index}
          onPick={go}
          onClose={() => setShowList(false)}
          onSubmit={() => {
            setShowList(false);
            submit();
          }}
        />
      )}

      {confirm === 'exit' && (
        <ConfirmDialog
          title="Vuoi uscire dal test?"
          text="Le risposte date finora andranno perse."
          cancelLabel="Continua il test"
          confirmLabel="Esci"
          onCancel={() => setConfirm(null)}
          onConfirm={() => nav.pop()}
        />
      )}
      {confirm === 'submit' && (
        <ConfirmDialog
          title={empty === 1 ? 'Manca 1 risposta' : `Mancano ${empty} risposte`}
          text="Se consegni adesso, le domande senza risposta contano come errori."
          cancelLabel="Torna alle domande"
          confirmLabel="Consegna lo stesso"
          onCancel={() => setConfirm(null)}
          onConfirm={() => finish(answers)}
        />
      )}
    </Screen>
  );
}

function QuestionList({ questions, answers, flags, current, onPick, onClose, onSubmit }) {
  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-ground">
      <TopBar>
        <CloseButton label="Chiudi" onClick={onClose} />
      </TopBar>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-xl px-4 pt-4 pb-6">
          <h2 className="text-[22px] font-bold">Elenco domande</h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-ink-2">
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 rounded bg-forest" /> Risposta data
            </span>
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 rounded border-2 border-line-2 bg-white" /> Senza risposta
            </span>
            <span className="flex items-center gap-2">
              <Flag className="h-4 w-4 text-[#A15C00]" fill="#E8A33D" /> Da rivedere
            </span>
          </div>
          <div className="mt-5 grid grid-cols-5 gap-2.5">
            {questions.map((q, i) => {
              const done = !!answers[q.id];
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onPick(i)}
                  aria-label={`Domanda ${i + 1}${done ? ', risposta data' : ', senza risposta'}${flags[q.id] ? ', da rivedere' : ''}`}
                  className={`relative flex h-14 items-center justify-center rounded-xl text-lg font-bold ${
                    done ? 'bg-forest text-white' : 'border-2 border-line-2 bg-white text-ink'
                  } ${i === current ? 'ring-4 ring-[#E8A33D]/60' : ''}`}
                >
                  {i + 1}
                  {flags[q.id] && <Flag className="absolute top-1 right-1 h-3.5 w-3.5 text-[#A15C00]" fill="#E8A33D" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <FooterBar>
        <PrimaryButton className="flex-1" onClick={onSubmit}>
          Consegna il test
        </PrimaryButton>
      </FooterBar>
    </div>
  );
}
