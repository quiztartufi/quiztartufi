import { Button, Screen, TopBar } from '../components/ui';
import { ALL_QUESTIONS } from '../lib/bank';
import { useNav } from '../lib/nav';
import { EXAM_MINUTES, EXAM_MIN_CORRECT, EXAM_SIZE, pickExam } from '../lib/quiz';
import { startExam } from '../lib/store';

export default function ExamStart() {
  const nav = useNav();
  const start = (left) => {
    startExam(pickExam(ALL_QUESTIONS), left);
    nav.replace('exam');
  };
  return (
    <Screen
      top={<TopBar />}
      footer={
        <>
          <Button onClick={() => start(EXAM_MINUTES * 60)}>Comincia con il tempo</Button>
          <Button secondary onClick={() => start(null)}>
            Comincia senza tempo
          </Button>
        </>
      }
    >
      <h1>Prova d’esame</h1>
      <ul className="facts">
        <li>Sono {EXAM_SIZE} domande prese a caso da tutti gli argomenti.</li>
        <li>Si passa con almeno {EXAM_MIN_CORRECT} risposte giuste.</li>
        <li>All’esame vero hai {EXAM_MINUTES} minuti.</li>
        <li>Se esci, la prova resta salvata e puoi riprenderla.</li>
      </ul>
    </Screen>
  );
}
