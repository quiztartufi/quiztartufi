import { useDeferredValue, useMemo, useState } from 'react';
import { QuestionReview, Screen, TopBar } from '../components/ui';
import { ALL_QUESTIONS } from '../lib/bank';
import { search } from '../lib/quiz';

const EXAMPLES = ['scorzone', 'tesserino', 'vanghetto', 'nocciolo'];

export default function Search() {
  const [term, setTerm] = useState('');
  const deferred = useDeferredValue(term);
  const found = useMemo(() => search(ALL_QUESTIONS, deferred), [deferred]);
  const ready = deferred.trim().length > 1;

  return (
    <Screen top={<TopBar />}>
      <h1>
        <label htmlFor="search">Cerca una domanda</label>
      </h1>
      <input
        id="search"
        className="search"
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Scrivi una parola"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      />
      {ready ? (
        <p role="status">
          {found.length === 0 && 'Nessuna domanda con questa parola. Prova con una parola più corta.'}
          {found.length === 1 && '1 domanda trovata'}
          {found.length > 1 && `${found.length} domande trovate`}
        </p>
      ) : (
        <>
          <p>Oppure tocca una di queste:</p>
          <div className="examples">
            {EXAMPLES.map((e) => (
              <button key={e} type="button" onClick={() => setTerm(e)}>
                {e}
              </button>
            ))}
          </div>
        </>
      )}
      {found.map((q) => (
        <QuestionReview key={q.n} question={q} />
      ))}
    </Screen>
  );
}
