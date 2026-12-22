import { useEffect, useState } from 'react';
import { Button, Options, Screen, TopBar, Truffle } from '../components/ui';
import { ALL_QUESTIONS, getSection } from '../lib/bank';
import { askForReviewSoon } from '../lib/native';
import { useNav } from '../lib/nav';
import { pickPractice } from '../lib/quiz';
import { isGoodPractice } from '../lib/review';
import { getState, recordAnswer } from '../lib/store';

// source: codice dell'argomento, oppure "wrong" per ripassare le domande sbagliate
function pick(source) {
  const { results } = getState();
  const pool = source === 'wrong' ? ALL_QUESTIONS.filter((q) => results[q.n] === false) : getSection(source).questions;
  return pickPractice(pool, results);
}

export default function Practice({ source }) {
  const nav = useNav();
  const [questions, setQuestions] = useState(() => pick(source));
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [right, setRight] = useState(0);
  const question = questions[index];
  const answered = chosen !== null;

  // Se la risposta giusta è fuori dallo schermo, la porta in vista
  useEffect(() => {
    if (answered) document.querySelector('.practice .is-right')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [answered]);

  const wentWell = !question && isGoodPractice(right, questions.length);
  useEffect(() => (wentWell ? askForReviewSoon('practice') : undefined), [wentWell]);

  if (!question) {
    const more = pick(source);
    return (
      <Screen
        top={<TopBar />}
        footer={
          <>
            {more.length > 0 && (
              <Button
                onClick={() => {
                  setQuestions(more);
                  setIndex(0);
                  setRight(0);
                }}
              >
                {more.length === 1 ? 'Riprova l’ultima domanda' : `Fai altre ${more.length} domande`}
              </Button>
            )}
            <Button secondary onClick={nav.home}>
              Torna all’inizio
            </Button>
          </>
        }
      >
        <header className="result">
          <Truffle progress={right / questions.length} className="result-truffle" />
          <h1>{more.length ? 'Hai finito' : 'Nessun errore da ripassare'}</h1>
          <p className="result-score">
            <strong>{right}</strong> giuste su {questions.length}
          </p>
        </header>
      </Screen>
    );
  }

  const isRight = chosen === question.correct;
  const choose = (i) => {
    setChosen(i);
    recordAnswer(question.n, i === question.correct);
    if (i === question.correct) setRight((r) => r + 1);
  };

  return (
    <Screen
      scrollKey={index}
      top={<TopBar back="Esci" center={`${index + 1} di ${questions.length}`} />}
      footerClass={answered ? (isRight ? 'footer-right' : 'footer-wrong') : 'footer-hint'}
      footer={
        <div aria-live="polite">
          {answered ? (
            <>
              <p className="verdict">{isRight ? 'Giusto!' : 'Sbagliato'}</p>
              <Button
                onClick={() => {
                  setChosen(null);
                  setIndex(index + 1);
                }}
              >
                {index === questions.length - 1 ? 'Finito' : 'Avanti'}
              </Button>
            </>
          ) : (
            <p>Tocca la risposta che ti sembra giusta.</p>
          )}
        </div>
      }
    >
      <h1 className="question">{question.text}</h1>
      <div className="practice">
        <Options question={question} chosen={chosen} reveal={answered} onChoose={choose} />
      </div>
      {answered && question.note && <p className="question-note">{question.note}</p>}
    </Screen>
  );
}
