import { Button, Screen, SourceLink, TopBar, Truffle } from '../components/ui';
import { SECTION_SOURCES } from '../data/sources';
import { getSection } from '../lib/bank';
import { useNav } from '../lib/nav';
import { PRACTICE_SIZE, countRight } from '../lib/quiz';
import { useStore } from '../lib/store';

export default function Topic({ code }) {
  const nav = useNav();
  const { results } = useStore();
  const section = getSection(code);
  const right = countRight(section.questions, results);
  const sources = SECTION_SOURCES[code];

  return (
    <Screen top={<TopBar />}>
      <header className="result">
        <Truffle progress={right / section.questions.length} className="result-truffle" />
        <h1>{section.name}</h1>
        <p>
          Finora {right} giuste su {section.questions.length}
        </p>
      </header>
      <div className="stack">
        <Button onClick={() => nav.open('practice', { source: code })}>Fai {PRACTICE_SIZE} domande</Button>
        <Button secondary onClick={() => nav.open('read', { code })}>
          Leggi domande e risposte
        </Button>
      </div>
      {sources.length > 0 && (
        <section>
          <h2>Le norme di questo argomento</h2>
          <div className="rows">
            {sources.map((s) => (
              <SourceLink key={s.title} source={s} />
            ))}
          </div>
        </section>
      )}
    </Screen>
  );
}
