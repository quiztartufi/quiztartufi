import { Check, ChevronRight, Clock, RotateCcw, Star } from 'lucide-react';
import { EXAM_MAX_ERRORS, EXAM_MINUTES, EXAM_SIZE, SECTIONS, newExamQuestions } from '../lib/data';
import { sectionProgress, update, useStore, wrongIds } from '../lib/store';
import { openStorePage } from '../lib/native';
import { Card, ListRow, ProgressBar, SectionBadge, Switch, useNav } from '../components/ui';

const logo = `${import.meta.env.BASE_URL}favicon.PNG`;

export default function Home() {
  const nav = useNav();
  const s = useStore();
  const last = s.history[0];
  const errorsToReview = wrongIds(s).length;

  const startExam = () => nav.push('quiz', { kind: 'exam', questions: newExamQuestions(), timer: s.timer });

  return (
    <>
      <header className="flex items-center gap-3 pt-6 pb-5">
        <img src={logo} alt="" className="h-12 w-12 rounded-xl" />
        <div className="flex flex-col">
          <span className="font-display text-[22px] leading-tight font-bold">Quiz Tartufi</span>
          <span className="text-[15px] text-muted">Toscana · esame per il tesserino</span>
        </div>
      </header>

      <section className="flex flex-col gap-3.5 rounded-3xl bg-forest px-5 pt-5 pb-5 text-white">
        <h1 className="font-display text-[28px] leading-tight font-bold">Simulazione d'esame</h1>
        <p className="text-[17px] leading-relaxed text-forest-soft">
          {EXAM_SIZE} domande da tutti gli argomenti. Si supera con massimo {EXAM_MAX_ERRORS} errori.
        </p>
        <div className="border-t border-white/20 pt-1">
          <Switch
            dark
            checked={s.timer}
            onChange={(v) => update(() => ({ timer: v }))}
            label={
              <span className="flex items-center gap-2.5">
                <Clock className="h-5 w-5" aria-hidden="true" />
                Cronometro {EXAM_MINUTES} minuti
              </span>
            }
          />
        </div>
        <button
          type="button"
          onClick={startExam}
          className="h-14 rounded-2xl bg-white text-lg font-bold text-forest-dark active:bg-forest-soft"
        >
          Inizia simulazione
        </button>
      </section>

      {last && (
        <Card className="mt-4">
          <ListRow
            onClick={errorsToReview ? () => nav.push('study', { source: 'errors' }) : undefined}
            disabled={!errorsToReview}
            left={
              <span
                className={`flex h-10 w-10 flex-none items-center justify-center rounded-full ${
                  last.passed ? 'bg-forest-tint text-forest' : 'bg-bad-soft text-bad'
                }`}
              >
                {last.passed ? <Check className="h-6 w-6" strokeWidth={2.6} /> : <RotateCcw className="h-5 w-5" strokeWidth={2.4} />}
              </span>
            }
            title={last.passed ? 'Ultima simulazione: superata' : 'Ultima simulazione: non superata'}
            subtitle={
              errorsToReview
                ? `${last.errors} ${last.errors === 1 ? 'errore' : 'errori'} · ripassa i tuoi errori`
                : `${last.errors} ${last.errors === 1 ? 'errore' : 'errori'}`
            }
          />
        </Card>
      )}

      <section className="mt-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[19px] font-bold">Allenati per argomento</h2>
          <button type="button" onClick={() => nav.setTab('topics')} className="min-h-12 text-base font-semibold text-forest underline">
            Vedi tutti
          </button>
        </div>
        <Card className="mt-1 overflow-hidden">
          {SECTIONS.slice(0, 3).map((sec) => {
            const p = sectionProgress(s, sec);
            return (
              <ListRow
                key={sec.code}
                onClick={() => nav.push('topic', { code: sec.code })}
                left={<SectionBadge section={sec} />}
                title={sec.name}
              >
                <span className="mt-1.5 flex items-center gap-3">
                  <ProgressBar value={p.right} max={p.total} className="h-2" />
                  <span className="w-14 flex-none text-right text-[15px] text-muted">
                    {p.right}/{p.total}
                  </span>
                </span>
              </ListRow>
            );
          })}
        </Card>
      </section>

      <button
        type="button"
        onClick={openStorePage}
        className="mx-auto mt-6 flex min-h-12 items-center gap-2 px-2 text-base font-semibold text-ink-2"
      >
        <Star className="h-5 w-5 text-[#B07A00]" fill="#B07A00" aria-hidden="true" />
        Lascia una recensione sul Play Store
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </>
  );
}
