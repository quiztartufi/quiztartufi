import { useEffect, useMemo, useRef, useState } from 'react';
import { BottomNav, NavContext, Screen } from './components/ui';
import { onAndroidBack } from './lib/native';
import Home from './screens/Home';
import Topics from './screens/Topics';
import Study from './screens/Study';
import Quiz from './screens/Quiz';
import Results from './screens/Results';
import Topic from './screens/Topic';
import StudySession from './screens/StudySession';

const TAB_SCREENS = { home: Home, topics: Topics, study: Study };
const SCREENS = { quiz: Quiz, results: Results, topic: Topic, study: StudySession };

export default function App() {
  const [tab, setTab] = useState('home');
  const [stack, setStack] = useState([]); // schermate aperte sopra la scheda corrente
  const interceptor = useRef(null);
  const nextKey = useRef(0);
  const current = useRef({ tab, stack });

  useEffect(() => {
    current.current = { tab, stack };
  }, [tab, stack]);

  const nav = useMemo(
    () => ({
      push: (name, props = {}) => setStack((s) => [...s, { name, props, key: ++nextKey.current }]),
      pop: () => setStack((s) => s.slice(0, -1)),
      replace: (name, props = {}) => setStack((s) => [...s.slice(0, -1), { name, props, key: ++nextKey.current }]),
      setTab: (t) => {
        setStack([]);
        setTab(t);
      },
      setBackInterceptor: (fn) => {
        interceptor.current = fn;
        return () => {
          if (interceptor.current === fn) interceptor.current = null;
        };
      },
    }),
    [],
  );

  // Tasto Indietro di Android
  useEffect(
    () =>
      onAndroidBack(() => {
        if (interceptor.current?.()) return true;
        const { tab: t, stack: s } = current.current;
        if (s.length) {
          nav.pop();
          return true;
        }
        if (t !== 'home') {
          nav.setTab('home');
          return true;
        }
        return false;
      }),
    [nav],
  );

  const TabScreen = TAB_SCREENS[tab];
  const top = stack[stack.length - 1];
  const TopScreen = top && SCREENS[top.name];

  return (
    <NavContext.Provider value={nav}>
      <div hidden={!!top}>
        <Screen key={tab} footer={<BottomNav tab={tab} onChange={nav.setTab} />}>
          <TabScreen />
        </Screen>
      </div>
      {TopScreen && <TopScreen key={top.key} {...top.props} />}
    </NavContext.Provider>
  );
}
