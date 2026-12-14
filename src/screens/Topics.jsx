import { ChevronRight, RotateCcw } from 'lucide-react';
import { SECTIONS } from '../lib/data';
import { sectionProgress, useStore, wrongIds } from '../lib/store';
import { Card, ListRow, SectionBadge, useNav } from '../components/ui';

export function progressText(p) {
  if (!p.seen) return `${p.total} domande · non ancora iniziato`;
  return `${p.total} domande · ${p.right} giuste`;
}

export function ErrorsCard({ count, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={!count}
      className="flex min-h-16 w-full items-center gap-3 rounded-2xl bg-truffle px-4 py-3 text-left text-white disabled:bg-[#8C7A6B]"
    >
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white/15">
        <RotateCcw className="h-[22px] w-[22px]" aria-hidden="true" />
      </span>
      <span className="flex flex-1 flex-col">
        <span className="text-[17px] font-bold">I miei errori</span>
        <span className="text-[15px] text-truffle-soft">
          {count ? `${count} ${count === 1 ? 'domanda' : 'domande'} da ripassare` : 'Per ora nessun errore da ripassare'}
        </span>
      </span>
      {count > 0 && <ChevronRight className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}

export default function Topics() {
  const nav = useNav();
  const s = useStore();
  const errors = wrongIds(s).length;

  return (
    <div className="flex flex-col gap-4 pt-6">
      <div className="flex flex-col gap-1.5 px-1">
        <h1 className="font-display text-[30px] leading-tight font-bold">Argomenti</h1>
        <p className="text-base leading-relaxed text-muted">Tocca un argomento: puoi fare il quiz oppure ripassare le risposte.</p>
      </div>
      <ErrorsCard count={errors} onOpen={() => nav.push('study', { source: 'errors' })} />
      <Card className="overflow-hidden">
        {SECTIONS.map((sec) => (
          <ListRow
            key={sec.code}
            onClick={() => nav.push('topic', { code: sec.code })}
            left={<SectionBadge section={sec} />}
            title={sec.name}
            subtitle={progressText(sectionProgress(s, sec))}
          />
        ))}
      </Card>
    </div>
  );
}
