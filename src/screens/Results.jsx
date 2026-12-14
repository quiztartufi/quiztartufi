import { useEffect } from 'react';
import { Check, ChevronRight, Star, X } from 'lucide-react';
import { getSection, newExamQuestions, scoreQuiz, shuffle } from '../lib/data';
import { maybeAskForReview, openStorePage } from '../lib/native';
import DogScene from '../components/DogScene';
import { Card, CloseButton, FooterBar, PrimaryButton, Screen, SecondaryButton, TopBar, useNav } from '../components/ui';

export default function Results({ kind, questions, answers, sectionCode, timer }) {
  const nav = useNav();
  const score = scoreQuiz(questions, answers);
  const wrong = questions.filter((q) => answers[q.id] !== q.correct);
  const what = kind === 'exam' ? 'Esame' : 'Quiz';

  // Dopo un esame superato chiediamo le stelline con la finestra ufficiale di Google Play
  useEffect(() => {
    if (kind !== 'exam' || !score.passed) return undefined;
    const t = setTimeout(maybeAskForReview, 2500);
    return () => clearTimeout(t);
  }, [kind, score.passed]);

  const again = () => nav.replace('quiz', { kind, questions, sectionCode, timer });
  const next = () => {
    if (kind === 'exam') return nav.replace('quiz', { kind, questions: newExamQuestions(), timer });
    // quiz per argomento: nuove domande a caso dello stesso argomento, stessa lunghezza
    const pool = getSection(sectionCode).questions;
    return nav.replace('quiz', { kind, questions: shuffle(pool).slice(0, questions.length), sectionCode, timer });
  };

  const header = (
    <TopBar>
      <span className="flex-1 text-lg font-bold">Risultati</span>
      <CloseButton label="Chiudi" onClick={() => nav.pop()} />
    </TopBar>
  );

  const footer = (
    <FooterBar>
      <SecondaryButton className="flex-1" onClick={again}>
        Ripeti test
      </SecondaryButton>
      <PrimaryButton className="flex-1" onClick={next}>
        Nuovo test
      </PrimaryButton>
    </FooterBar>
  );

  return (
    <Screen header={header} footer={footer} className="flex flex-col gap-4 pt-4">
      <Card className="flex flex-col items-center gap-2 px-5 pt-4 pb-6 text-center">
        <DogScene found={score.passed ? 'truffle' : 'cone'} width={250} />
        <h1 className={`font-display text-[30px] leading-tight font-bold ${score.passed ? 'text-forest-dark' : 'text-bad'}`}>
          {score.passed ? `${what} superato!` : `${what} non superato`}
        </h1>
        <p className="text-lg leading-relaxed text-ink-2">
          {score.errors === 0
            ? 'Nessun errore: perfetto!'
            : `Hai fatto ${score.errors} ${score.errors === 1 ? 'errore' : 'errori'}. Il massimo consentito è ${score.maxErrors}.`}
          {!score.passed && ' Ripassa gli errori qui sotto e riprova.'}
        </p>
        <p className="mt-1 rounded-full bg-truffle-soft px-4 py-1.5 text-base font-semibold text-truffle">
          Bottino: {score.correct} {score.correct === 1 ? 'tartufo' : 'tartufi'} e {score.errors} {score.errors === 1 ? 'pigna' : 'pigne'}
        </p>
      </Card>

      <div className="grid grid-cols-3 gap-2">
        <Stat value={score.correct} label={score.correct === 1 ? 'giusta' : 'giuste'} tone="bg-forest-soft text-forest-dark" />
        <Stat value={score.wrong} label={score.wrong === 1 ? 'sbagliata' : 'sbagliate'} tone="bg-bad-soft text-bad" />
        <Stat value={score.empty} label={score.empty === 1 ? 'non data' : 'non date'} tone="bg-warn-soft text-warn" />
      </div>

      <Card>
        <button type="button" onClick={openStorePage} className="flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left">
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-warn-soft">
            <Star className="h-[22px] w-[22px] text-[#B07A00]" fill="#B07A00" aria-hidden="true" />
          </span>
          <span className="flex flex-1 flex-col">
            <span className="text-[17px] font-semibold">Lascia una recensione</span>
            <span className="text-[15px] text-muted">Bastano due minuti sul Play Store</span>
          </span>
          <ChevronRight className="h-5 w-5 text-muted" aria-hidden="true" />
        </button>
      </Card>

      {wrong.length > 0 && (
        <section className="mt-2 flex flex-col gap-3">
          <h2 className="text-xl font-bold">Rivedi gli errori ({wrong.length})</h2>
          {wrong.map((q) => (
            <WrongAnswer key={q.id} q={q} given={answers[q.id]} number={questions.indexOf(q) + 1} />
          ))}
        </section>
      )}
    </Screen>
  );
}

function Stat({ value, label, tone }) {
  return (
    <div className={`flex flex-col items-center rounded-2xl px-2 py-3 ${tone}`}>
      <span className="text-[28px] leading-tight font-bold">{value}</span>
      <span className="text-[15px] font-semibold">{label}</span>
    </div>
  );
}

function WrongAnswer({ q, given, number }) {
  const option = (key) => q.options.find((o) => o.key === key) ?? { label: '', text: '' };
  return (
    <Card className="flex flex-col gap-2.5 p-4">
      <span className="text-[15px] font-semibold text-truffle">
        Domanda {number} · {getSection(q.section).short}
      </span>
      <p className="text-[17px] leading-relaxed">{q.text}</p>
      <div className="flex items-start gap-2.5 rounded-xl bg-bad-soft px-3 py-2.5 text-base leading-snug text-bad-dark">
        <X className="mt-0.5 h-5 w-5 flex-none text-bad" strokeWidth={2.6} aria-hidden="true" />
        <span>
          {given ? (
            <>
              <b>La tua risposta:</b> {option(given).label}) {option(given).text}
            </>
          ) : (
            <b>Non hai risposto</b>
          )}
        </span>
      </div>
      <div className="flex items-start gap-2.5 rounded-xl bg-forest-soft px-3 py-2.5 text-base leading-snug text-[#173320]">
        <Check className="mt-0.5 h-5 w-5 flex-none text-forest" strokeWidth={2.6} aria-hidden="true" />
        <span>
          <b>Risposta giusta:</b> {q.correctLabel}) {option(q.correct).text}
        </span>
      </div>
    </Card>
  );
}
