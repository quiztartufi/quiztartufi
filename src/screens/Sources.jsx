import { Row, Screen, SourceLink, TopBar } from '../components/ui';
import { SOURCES } from '../data/sources';
import { openStorePage } from '../lib/native';

const EMAIL = 'quiztartufi@outlook.it';
const PRIVACY = 'https://quiztartufi.github.io/quiztartufi/privacy-policy';

export default function Sources() {
  return (
    <Screen top={<TopBar />}>
      <h1>Fonti e informazioni</h1>
      <section className="disclaimer">
        <h2>Questa app non è ufficiale</h2>
        <p>
          È un progetto personale, fatto per hobby, per aiutare chi si prepara all’esame. Non rappresenta la Regione Toscana né altri enti pubblici,
          non è autorizzata né approvata da loro e non permette di iscriversi all’esame o di chiedere il tesserino.
        </p>
        <p>Per informazioni valide a tutti gli effetti consulta sempre i siti ufficiali qui sotto.</p>
      </section>
      <section>
        <h2>Fonti ufficiali</h2>
        <p className="lead">Domande e risposte vengono dall’elenco pubblicato dalla Regione Toscana. Le leggi citate sono queste.</p>
        <div className="rows">
          {SOURCES.map((s) => (
            <SourceLink key={s.title} source={s} />
          ))}
        </div>
      </section>
      <section>
        <h2>Privacy</h2>
        <p>L’app non raccoglie dati e non chiede di registrarsi. Le tue risposte restano su questo telefono.</p>
        <p>
          <a href={PRIVACY} target="_blank" rel="noopener noreferrer">
            Leggi l’informativa completa
          </a>
        </p>
      </section>
      <section>
        <h2>Contatti</h2>
        <p>
          Hai trovato un errore? Scrivi a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <div className="rows">
          <Row title="Lascia una recensione" detail="Si apre il Play Store" onClick={openStorePage} />
        </div>
      </section>
    </Screen>
  );
}
