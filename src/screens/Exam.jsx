import { useCallback, useEffect, useMemo } from 'react';
import { Button, Options, Screen, TopBar } from '../components/ui';
import { getQuestions } from '../lib/bank';
import { useNav } from '../lib/nav';
import { formatTime, score } from '../lib/quiz';
import { finishExam, updateExam, useStore } from '../lib/store';

// Prima della consegna: dice quali domande sono rimaste senza risposta
function Handover({ questions, answers, goTo, onFinish }) {
  const empty = questions.map((q, i) => [q, i]).filter(([q]) => !(q.n in answers));
  return (
    <>
      <h1>{empty.length ? 'Mancano delle risposte' : 'Hai risposto a tutto'}</h1>
      {empty.length ? (
        <>
          <p>
            {empty.length === 1 ? 'Una domanda è' : `${empty.length} domande sono`} senza risposta. Vengono contate come errori. Tocca un numero
            per rispondere.
          </p>
          <div className="numbers">
            {empty.map(([q, i]) => (
              <button key={q.n} type="button" aria-label={`Vai alla domanda ${i + 1}`} onClick={() => goTo(i)}>
                {i + 1}
              </button>
            ))}
          </div>
        </>
      ) : (
        <p>Puoi consegnare, oppure tornare indietro e ricontrollare.</p>
      )}
      <Button onClick={onFinish}>Consegna la prova</Button>
    </>
  );
}

export default function Exam() {
  const nav = useNav();
  const { exam } = useStore();
  const numbers = exam?.numbers;
  const questions = useMemo(() => getQuestions(numbers ?? []), [numbers]);
  const timed = exam != null && exam.left !== null;
  const timeUp = timed && exam.left <= 0;

  const finish = useCallback(
    (expired) => {
      const result = score(questions, exam.answers);
      nav.replace('examResult', { result, answers: exam.answers, expired });
      finishExam(questions, exam.answers, result);
    },
    [nav, questions, exam],
  );

  // Il tempo si ferma se l'app non è in primo piano (per esempio durante una telefonata)
  useEffect(() => {
    if (!timed) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) updateExam((e) => ({ left: e.left - 1 }));
    }, 1000);
    return () => clearInterval(id);
  }, [timed]);

  useEffect(() => {
    if (timeUp) finish(true);
  }, [timeUp, finish]);

  if (!exam) return null;
  const { index, answers } = exam;
  const goTo = (i) => updateExam(() => ({ index: i }));
  const last = questions.length;
  const question = questions[index];

  return (
    <Screen
      scrollKey={index}
      top={
        <>
          <TopBar
            back="Esci"
            center={question ? `${index + 1} di ${last}` : 'Consegna'}
            right={timed && <span className={exam.left < 300 ? 'time-short' : ''}>{formatTime(exam.left)}</span>}
          />
          <div className="progress" aria-hidden="true">
            <div className="column">
              <div style={{ width: `${(Math.min(index + 1, last) / last) * 100}%` }} />
            </div>
          </div>
        </>
      }
      footerClass="footer-pair"
      footer={
        question ? (
          <>
            <Button secondary disabled={index === 0} onClick={() => goTo(index - 1)}>
              Indietro
            </Button>
            <Button onClick={() => goTo(index + 1)}>{index === last - 1 ? 'Finito' : 'Avanti'}</Button>
          </>
        ) : (
          <Button secondary onClick={() => goTo(last - 1)}>
            Torna alle domande
          </Button>
        )
      }
    >
      {question ? (
        <>
          <h1 className="question">{question.text}</h1>
          <Options
            question={question}
            chosen={answers[question.n]}
            onChoose={(i) => updateExam((e) => ({ answers: { ...e.answers, [question.n]: i } }))}
          />
        </>
      ) : (
        <Handover questions={questions} answers={answers} goTo={goTo} onFinish={() => finish(false)} />
      )}
    </Screen>
  );
}
