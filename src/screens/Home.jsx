import { Button, Row, Truffle } from '../components/ui';
import { ALL_QUESTIONS, SECTIONS, getQuestions } from '../lib/bank';
import { openStorePage } from '../lib/native';
import { useNav } from '../lib/nav';
import { EXAM_MINUTES, EXAM_MIN_CORRECT, EXAM_SIZE, countRight, formatTime } from '../lib/quiz';
import { useStore } from '../lib/store';

function ExamBlock({ exam, lastExam }) {
  const nav = useNav();
  if (exam) {
    const done = Object.keys(exam.answers).length;
    return (
      <section className="home-exam">
        <h2>Hai una prova a metà</h2>
        <p>
          Hai risposto a {done} domande su {exam.numbers.length}
          {exam.left !== null && `, restano ${formatTime(exam.left)} minuti`}.
        </p>
        <Button onClick={() => nav.open('exam')}>Riprendi la prova</Button>
        <Button secondary onClick={() => nav.open('examStart')}>
          Comincia da capo
        </Button>
      </section>
    );
  }
  return (
    <section className="home-exam">
      <h2>Prova d’esame</h2>
      <p>
        {EXAM_SIZE} domande in {EXAM_MINUTES} minuti. Servono almeno {EXAM_MIN_CORRECT} risposte giuste.
      </p>
      <Button onClick={() => nav.open('examStart')}>Comincia</Button>
      {lastExam && (
        <p className="home-last">
          Ultima prova: {lastExam.correct} giuste su {EXAM_SIZE}, {lastExam.passed ? 'superata' : 'non superata'}
        </p>
      )}
    </section>
  );
}

export default function Home() {
  const nav = useNav();
  const { results, exam, lastExam } = useStore();
  const wrong = getQuestions(Object.keys(results).filter((n) => !results[n]).map(Number));

  return (
    <div className="screen">
      <main className="body">
        <div className="column home">
          <header className="hero">
            <div className="hero-title">
              <h1>
                Quiz
                <br />
                Tartufi
                <br />
                Toscana
              </h1>
              <button type="button" onClick={() => nav.open('sources')}>
                App non ufficiale
              </button>
            </div>
            <Truffle progress={countRight(ALL_QUESTIONS, results) / ALL_QUESTIONS.length} className="hero-truffle" />
          </header>

          <ExamBlock exam={exam} lastExam={lastExam} />

          <section>
            <h2>Allenati per argomento</h2>
            <p className="lead">Il tartufo matura quando rispondi bene.</p>
            <div className="rows">
              {SECTIONS.map((s) => {
                const right = countRight(s.questions, results);
                return (
                  <Row
                    key={s.code}
                    left={<Truffle small progress={right / s.questions.length} className="row-truffle" />}
                    title={s.name}
                    detail={`${right} giuste su ${s.questions.length}`}
                    onClick={() => nav.open('topic', { code: s.code })}
                  />
                );
              })}
            </div>
          </section>

          <section>
            <h2>Altro</h2>
            <div className="rows">
              {wrong.length > 0 && (
                <Row
                  title="Ripassa i tuoi errori"
                  detail={wrong.length === 1 ? '1 domanda sbagliata' : `${wrong.length} domande sbagliate`}
                  onClick={() => nav.open('practice', { source: 'wrong' })}
                />
              )}
              <Row title="Cerca una domanda" detail="Scrivi una parola e leggi la risposta" onClick={() => nav.open('search')} />
              <Row title="Lascia una recensione" detail="Si apre il Play Store" onClick={openStorePage} />
              <Row title="Fonti ufficiali e informazioni" detail="App non legata alla Regione Toscana" onClick={() => nav.open('sources')} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
