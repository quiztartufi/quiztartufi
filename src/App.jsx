import { useEffect, useMemo, useRef, useState } from 'react';
import { NavContext } from './lib/nav';
import { askForReviewSoon, onAndroidBack } from './lib/native';
import { update } from './lib/store';
import Home from './screens/Home';
import ExamStart from './screens/ExamStart';
import Exam from './screens/Exam';
import ExamResult from './screens/ExamResult';
import Topic from './screens/Topic';
import Practice from './screens/Practice';
import Read from './screens/Read';
import Search from './screens/Search';
import Sources from './screens/Sources';

const SCREENS = {
  examStart: ExamStart,
  exam: Exam,
  examResult: ExamResult,
  topic: Topic,
  practice: Practice,
  read: Read,
  search: Search,
  sources: Sources,
};

const TICK_SECONDS = 15;
const STUDY_SCREENS = ['topic', 'practice', 'search']; // tornando da qui si è studiato con calma; da una prova no

// Le schermate si aprono una sopra l'altra: "Indietro" (nell'app o sul telefono) torna sempre alla precedente.
export default function App() {
  const [stack, setStack] = useState([]);
  const nextKey = useRef(0);
  const depth = useRef(0);

  useEffect(() => {
    depth.current = stack.length;
  }, [stack]);

  const nav = useMemo(
    () => ({
      open: (name, props = {}) => setStack((s) => [...s, { name, props, key: ++nextKey.current }]),
      replace: (name, props = {}) => setStack((s) => [...s.slice(0, -1), { name, props, key: ++nextKey.current }]),
      back: () => setStack((s) => s.slice(0, -1)),
      home: () => setStack([]),
    }),
    [],
  );

  useEffect(
    () =>
      onAndroidBack(() => {
        if (!depth.current) return false;
        nav.back();
        return true;
      }),
    [nav],
  );

  // Conta il tempo solo mentre l'app è davanti agli occhi
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') update((s) => ({ secondsUsed: s.secondsUsed + TICK_SECONDS }));
    }, TICK_SECONDS * 1000);
    return () => clearInterval(id);
  }, []);

  const opened = stack[0]?.name;
  const cameFrom = useRef(null);
  useEffect(() => {
    const previous = cameFrom.current;
    cameFrom.current = opened;
    return !opened && STUDY_SCREENS.includes(previous) ? askForReviewSoon('home') : undefined;
  }, [opened]);

  return (
    <NavContext.Provider value={nav}>
      <div hidden={stack.length > 0}>
        <Home />
      </div>
      {stack.map(({ name, props, key }, i) => {
        const Current = SCREENS[name];
        // la schermata sotto resta pronta, così tornando indietro si ritrova il punto in cui si era
        return (
          <div key={key} hidden={i < stack.length - 1}>
            <Current {...props} />
          </div>
        );
      })}
    </NavContext.Provider>
  );
}
