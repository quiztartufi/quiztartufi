import { ChevronLeft } from 'lucide-react';
import { getSection, shuffle } from '../lib/data';
import { sectionProgress, useStore } from '../lib/store';
import { Card, PillButton, PrimaryButton, ProgressBar, Screen, SecondaryButton, SectionBadge, TopBar, useNav } from '../components/ui';

const QUICK = 10;

export default function Topic({ code }) {
  const nav = useNav();
  const s = useStore();
  const sec = getSection(code);
  const p = sectionProgress(s, sec);
  const wrongHere = sec.questions.filter((q) => s.results[q.id] === false).length;

  const startQuiz = (questions) => nav.push('quiz', { kind: 'section', questions, sectionCode: code, timer: false });

  const header = (
    <TopBar>
      <PillButton onClick={() => nav.pop()}>
        <ChevronLeft className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
        Indietro
      </PillButton>
    </TopBar>
  );

  return (
    <Screen header={header} className="flex flex-col gap-5 pt-5">
      <div className="flex items-center gap-4">
        <SectionBadge section={sec} size="lg" />
        <div className="flex flex-col">
          <h1 className="font-display text-[26px] leading-tight font-bold">{sec.name}</h1>
          <span className="text-base text-muted">{sec.questions.length} domande</span>
        </div>
      </div>

      <Card className="flex flex-col gap-2.5 p-4">
        <span className="text-[17px]">
          {p.seen ? (
            <>
              Hai risposto giusto a <b>{p.right}</b> domande su {p.total}.
            </>
          ) : (
            'Non hai ancora fatto domande di questo argomento.'
          )}
        </span>
        <ProgressBar value={p.right} max={p.total} />
      </Card>

      <div className="flex flex-col gap-3">
        <h2 className="text-[19px] font-bold">Mettiti alla prova</h2>
        <PrimaryButton onClick={() => startQuiz(shuffle(sec.questions).slice(0, QUICK))}>Quiz veloce: {QUICK} domande</PrimaryButton>
        <SecondaryButton onClick={() => startQuiz(sec.questions)}>Quiz completo: {sec.questions.length} domande</SecondaryButton>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-[19px] font-bold">Ripassa</h2>
        <SecondaryButton onClick={() => nav.push('study', { source: code })}>Ripassa le risposte</SecondaryButton>
        {wrongHere > 0 && (
          <SecondaryButton onClick={() => nav.push('study', { source: 'errors', section: code })}>
            Ripassa i tuoi errori ({wrongHere})
          </SecondaryButton>
        )}
      </div>
    </Screen>
  );
}
