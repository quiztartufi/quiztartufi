import { Button, Screen, TopBar, Truffle } from '../components/ui';
import { getSection } from '../lib/bank';
import { useNav } from '../lib/nav';
import { PRACTICE_SIZE, countRight } from '../lib/quiz';
import { useStore } from '../lib/store';

export default function Topic({ code }) {
  const nav = useNav();
  const { results } = useStore();
  const section = getSection(code);
  const right = countRight(section.questions, results);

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
    </Screen>
  );
}
