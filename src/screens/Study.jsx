import { useState } from 'react';
import { Search } from 'lucide-react';
import { SECTIONS, getSection, searchQuestions } from '../lib/data';
import { sectionProgress, useStore, wrongIds } from '../lib/store';
import { Card, ListRow, SectionBadge, useNav } from '../components/ui';
import { ErrorsCard, progressText } from './Topics';

const MAX_RESULTS = 40;

export default function Study() {
  const nav = useNav();
  const s = useStore();
  const [term, setTerm] = useState('');
  const found = searchQuestions(term);
  const searching = term.trim().length >= 2;

  return (
    <div className="flex flex-col gap-4 pt-6">
      <div className="flex flex-col gap-1.5 px-1">
        <h1 className="font-display text-[30px] leading-tight font-bold">Studio</h1>
        <p className="text-base leading-relaxed text-muted">Ripassa le domande con la risposta giusta, oppure cerca una parola.</p>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="px-1 text-base font-semibold">Cerca una parola</span>
        <span className="flex h-14 items-center gap-2 rounded-2xl border-2 border-line-2 bg-white px-4 focus-within:border-forest">
          <Search className="h-5 w-5 flex-none text-muted" aria-hidden="true" />
          <input
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="es. leccio, scorzone, raccolta"
            className="h-full min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-[#8A8378]"
          />
        </span>
      </label>

      {searching ? (
        <section className="flex flex-col gap-3">
          <p className="px-1 text-base text-muted">
            {found.length === 0
              ? 'Nessuna domanda contiene questa parola.'
              : `${found.length} ${found.length === 1 ? 'domanda trovata' : 'domande trovate'}${found.length > MAX_RESULTS ? ` (le prime ${MAX_RESULTS})` : ''}`}
          </p>
          {found.slice(0, MAX_RESULTS).map((q) => (
            <Card key={q.id} className="flex flex-col gap-2 p-4">
              <span className="text-[15px] font-semibold text-truffle">{getSection(q.section).short}</span>
              <p className="text-[17px] leading-relaxed">{q.text}</p>
              <p className="rounded-xl bg-forest-soft px-3 py-2.5 text-base leading-snug text-[#173320]">
                <b>Risposta giusta:</b> {q.correctLabel}) {q.options.find((o) => o.key === q.correct)?.text}
              </p>
            </Card>
          ))}
        </section>
      ) : (
        <>
          <ErrorsCard count={wrongIds(s).length} onOpen={() => nav.push('study', { source: 'errors' })} />
          <h2 className="mt-1 px-1 text-[19px] font-bold">Ripassa per argomento</h2>
          <Card className="overflow-hidden">
            <ListRow onClick={() => nav.push('study', { source: 'all' })} title="Tutti gli argomenti" subtitle={`${SECTIONS.reduce((n, x) => n + x.questions.length, 0)} domande`} />
            {SECTIONS.map((sec) => (
              <ListRow
                key={sec.code}
                onClick={() => nav.push('study', { source: sec.code })}
                left={<SectionBadge section={sec} />}
                title={sec.name}
                subtitle={progressText(sectionProgress(s, sec))}
              />
            ))}
          </Card>
        </>
      )}
    </div>
  );
}
