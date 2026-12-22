import { useEffect } from 'react';
import { Button, QuestionReview, Screen, Truffle } from '../components/ui';
import { useNav } from '../lib/nav';
import { maybeAskForReview } from '../lib/native';
import { EXAM_MIN_CORRECT } from '../lib/quiz';

export default function ExamResult({ result, answers, expired }) {
  const nav = useNav();
  const { correct, total, wrong, passed } = result;

  useEffect(() => {
    if (!passed) return undefined;
    const id = setTimeout(maybeAskForReview, 2500);
    return () => clearTimeout(id);
  }, [passed]);

  return (
    <Screen
      footer={
        <>
          <Button onClick={() => nav.replace('examStart')}>Fai un’altra prova</Button>
          <Button secondary onClick={nav.home}>
            Torna all’inizio
          </Button>
        </>
      }
    >
      <header className="result">
        <Truffle progress={passed ? 1 : correct / total / 2} className="result-truffle" />
        <h1>{passed ? 'Prova superata' : 'Prova non superata'}</h1>
        <p className="result-score">
          <strong>{correct}</strong> giuste su {total}
        </p>
        <p>
          {expired && 'Il tempo è finito. '}
          {passed ? 'Il tartufo è maturo.' : `Ne servono almeno ${EXAM_MIN_CORRECT}. Riprova quando vuoi.`}
        </p>
      </header>
      {wrong.length > 0 && (
        <section>
          <h2>{wrong.length === 1 ? 'La domanda sbagliata' : `Le ${wrong.length} domande sbagliate`}</h2>
          {wrong.map((q) => (
            <QuestionReview key={q.n} question={q} chosen={answers[q.n]} />
          ))}
        </section>
      )}
    </Screen>
  );
}
