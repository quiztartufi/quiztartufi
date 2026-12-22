import { useEffect, useRef } from 'react';
import mature from '../assets/truffle/mature.webp';
import matureSmall from '../assets/truffle/mature-small.webp';
import unripe from '../assets/truffle/unripe.webp';
import unripeSmall from '../assets/truffle/unripe-small.webp';
import { QUESTIONS_PDF } from '../data/sources';
import { useNav } from '../lib/nav';

// Struttura comune: barra in alto, contenuto che scorre, pulsanti fissi in basso.
// "scrollKey" riporta in cima quando cambia il contenuto (per esempio la domanda).
export function Screen({ top, footer, footerClass = '', scrollKey, children }) {
  const body = useRef(null);
  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [scrollKey]);
  return (
    <div className="screen">
      {top}
      <main className="body" ref={body}>
        <div className="column">{children}</div>
      </main>
      {footer && (
        <div className={`footer ${footerClass}`}>
          <div className="column">{footer}</div>
        </div>
      )}
    </div>
  );
}

export function TopBar({ back = 'Indietro', onBack, center, right }) {
  const nav = useNav();
  return (
    <header className="topbar">
      <div className="column">
        <button type="button" className="topbar-back" onClick={onBack ?? nav.back}>
          <svg viewBox="0 0 12 20" aria-hidden="true">
            <path d="M10 2 2 10l8 8" />
          </svg>
          {back}
        </button>
        {center && <span className="topbar-center">{center}</span>}
        {right && <span className="topbar-right">{right}</span>}
      </div>
    </header>
  );
}

export function Button({ secondary, className = '', ...props }) {
  return <button type="button" className={`button ${secondary ? 'button-secondary' : ''} ${className}`} {...props} />;
}

// La fetta di tartufo: chiara quando è acerba, scura quando è matura (progress va da 0 a 1)
export function Truffle({ progress, small, className = '' }) {
  return (
    <span className={`truffle ${className}`} aria-hidden="true">
      <img src={small ? unripeSmall : unripe} alt="" />
      <img src={small ? matureSmall : mature} alt="" style={{ opacity: progress }} />
    </span>
  );
}

export function Row({ title, detail, left, onClick }) {
  return (
    <button type="button" className="row" onClick={onClick}>
      {left}
      <span className="row-text">
        <strong>{title}</strong>
        {detail && <span>{detail}</span>}
      </span>
      <svg className="row-arrow" viewBox="0 0 12 20" aria-hidden="true">
        <path d="m2 2 8 8-8 8" />
      </svg>
    </button>
  );
}

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m4 13 5.5 5.5L20 6.5" />
  </svg>
);
const Cross = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
);

// Le tre risposte. Con "reveal" si vede quale è giusta e, se diversa, quella scelta.
export function Options({ question, chosen, reveal, onChoose }) {
  return (
    <div className="options" role="group" aria-label="Risposte">
      {question.options.map((text, i) => {
        const right = reveal && i === question.correct;
        const wrong = reveal && i === chosen && !right;
        const state = right ? 'is-right' : wrong ? 'is-wrong' : reveal ? 'is-other' : i === chosen ? 'is-chosen' : '';
        const content = (
          <>
            <span className="option-mark">
              {(right || (!reveal && i === chosen)) && <Check />}
              {wrong && <Cross />}
            </span>
            <span>
              {right && <b className="option-label">Risposta giusta</b>}
              {wrong && <b className="option-label">La tua risposta</b>}
              {text}
            </span>
          </>
        );
        return reveal || !onChoose ? (
          <div key={i} className={`option ${state}`}>
            {content}
          </div>
        ) : (
          <button key={i} type="button" className={`option ${state}`} aria-pressed={i === chosen} onClick={() => onChoose(i)}>
            {content}
          </button>
        );
      })}
    </div>
  );
}

// Da dove viene la domanda: numero nel documento della Regione, con il collegamento
export function QuestionSource({ question }) {
  return (
    <div className="question-source">
      {question.note && <p className="question-note">{question.note}</p>}
      <p>
        Fonte: domanda {question.n} dell’elenco della Regione Toscana.{' '}
        <a href={QUESTIONS_PDF} target="_blank" rel="noopener noreferrer">
          Apri il documento
        </a>
      </p>
    </div>
  );
}

export function QuestionReview({ question, chosen }) {
  return (
    <article className="review">
      <h3>{question.text}</h3>
      <Options question={question} chosen={chosen} reveal />
      <QuestionSource question={question} />
    </article>
  );
}

export function SourceLink({ source }) {
  return (
    <a className="row" href={source.url} target="_blank" rel="noopener noreferrer">
      <span className="row-text">
        <strong>{source.title}</strong>
        <span>{source.detail}</span>
        <span className="row-site">{source.site}</span>
      </span>
      <span className="row-open">Apri</span>
    </a>
  );
}
