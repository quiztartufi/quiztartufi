import { QuestionReview, Screen, TopBar } from '../components/ui';
import { getSection } from '../lib/bank';

export default function Read({ code }) {
  const section = getSection(code);
  return (
    <Screen top={<TopBar />}>
      <h1>{section.name}</h1>
      <p>{section.questions.length} domande con la risposta giusta. Scorri verso il basso per leggerle tutte.</p>
      {section.questions.map((q) => (
        <QuestionReview key={q.n} question={q} />
      ))}
    </Screen>
  );
}
