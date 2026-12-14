import { createContext, useContext, useEffect, useRef } from 'react';
import { BookOpen, ChevronRight, House, Layers, X } from 'lucide-react';

// ---- Navigazione tra schermate ----
export const NavContext = createContext(null);
export const useNav = () => useContext(NavContext);

// Una schermata può intercettare il tasto Indietro (es. chiedere conferma prima di uscire dal test)
export function useBackInterceptor(handler) {
  const nav = useNav();
  const ref = useRef(handler);
  useEffect(() => {
    ref.current = handler;
  });
  useEffect(() => nav.setBackInterceptor(() => ref.current()), [nav]);
}

// ---- Struttura di una schermata: intestazione, contenuto che scorre, barra in basso ----
export function Screen({ header, footer, children, className = '' }) {
  return (
    <div className="flex h-dvh flex-col">
      {header}
      <main className="flex-1 overflow-y-auto">
        <div className={`mx-auto w-full max-w-xl px-4 pb-6 ${className}`}>{children}</div>
      </main>
      {footer}
    </div>
  );
}

export function FooterBar({ children }) {
  return (
    <div className="border-t border-line bg-white">
      <div className="mx-auto flex w-full max-w-xl gap-3 px-4 pt-3 pb-4">{children}</div>
    </div>
  );
}

export function TopBar({ children }) {
  return <div className="mx-auto flex w-full max-w-xl items-center gap-2 px-4 pt-4">{children}</div>;
}

// ---- Pulsanti (alti almeno 48 px, sempre con la scritta) ----
export function PrimaryButton({ className = '', ...props }) {
  return (
    <button
      type="button"
      className={`flex h-14 items-center justify-center gap-2 rounded-2xl bg-forest px-4 text-lg font-bold text-white active:bg-forest-dark disabled:opacity-40 ${className}`}
      {...props}
    />
  );
}

export function SecondaryButton({ className = '', ...props }) {
  return (
    <button
      type="button"
      className={`flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-line-2 bg-white px-4 text-lg font-semibold text-ink active:bg-ground disabled:opacity-40 ${className}`}
      {...props}
    />
  );
}

export function PillButton({ className = '', ...props }) {
  return (
    <button
      type="button"
      className={`flex h-12 items-center gap-1.5 rounded-full border border-line-2 bg-white pr-4 pl-3 text-base font-semibold text-ink active:bg-ground ${className}`}
      {...props}
    />
  );
}

export function CloseButton({ label = 'Esci', onClick }) {
  return (
    <PillButton onClick={onClick}>
      <X className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
      {label}
    </PillButton>
  );
}

// ---- Interruttore on/off ----
export function Switch({ checked, onChange, label, dark = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`flex min-h-12 w-full items-center gap-3 text-left text-[17px] font-medium ${dark ? 'text-white' : 'text-ink'}`}
    >
      <span className="flex-1">{label}</span>
      <span
        className={`relative h-[30px] w-[52px] flex-none rounded-full transition-colors ${
          checked ? (dark ? 'bg-white' : 'bg-forest') : dark ? 'bg-white/30' : 'bg-[#CFC9BE]'
        }`}
      >
        <span
          className={`absolute top-1 h-[22px] w-[22px] rounded-full transition-all ${checked ? 'left-[26px]' : 'left-1'} ${
            checked && dark ? 'bg-forest' : 'bg-white'
          }`}
        />
      </span>
    </button>
  );
}

// ---- Elementi delle liste ----
export function SectionBadge({ section, size = 'md' }) {
  const s = size === 'lg' ? 'h-14 w-14 text-2xl rounded-2xl' : 'h-10 w-10 text-[17px] rounded-xl';
  return (
    <span className={`flex flex-none items-center justify-center bg-truffle-soft font-bold text-truffle ${s}`} aria-hidden="true">
      {section.badge}
    </span>
  );
}

export function ProgressBar({ value, max, className = 'h-2.5' }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div className={`w-full rounded-full bg-[#DDD8CF] ${className}`}>
      <div className={`rounded-full bg-forest transition-all duration-300 ${className}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function ListRow({ onClick, left, title, subtitle, children, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex min-h-16 w-full items-center gap-3 border-b border-[#EEEAE3] px-4 py-2.5 text-left last:border-b-0 active:bg-ground disabled:active:bg-transparent"
    >
      {left}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[17px] leading-snug font-semibold">{title}</span>
        {subtitle && <span className="text-[15px] text-muted">{subtitle}</span>}
        {children}
      </span>
      {!disabled && <ChevronRight className="h-5 w-5 flex-none text-muted" aria-hidden="true" />}
    </button>
  );
}

export function Card({ className = '', ...props }) {
  return <div className={`rounded-2xl border border-line bg-white ${className}`} {...props} />;
}

// ---- Finestra di conferma con domande chiare ----
export function ConfirmDialog({ title, text, confirmLabel, cancelLabel, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={onCancel}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="confirm-title" className="text-[22px] leading-tight font-bold">
          {title}
        </h2>
        <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{text}</p>
        <div className="mt-6 flex flex-col gap-3">
          <PrimaryButton onClick={onCancel}>{cancelLabel}</PrimaryButton>
          <SecondaryButton onClick={onConfirm}>{confirmLabel}</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

// ---- Barra di navigazione in basso ----
const TABS = [
  { id: 'home', label: 'Esame', Icon: House },
  { id: 'topics', label: 'Argomenti', Icon: Layers },
  { id: 'study', label: 'Studio', Icon: BookOpen },
];

export function BottomNav({ tab, onChange }) {
  return (
    <nav className="border-t border-line bg-white" aria-label="Sezioni dell'app">
      <div className="mx-auto grid w-full max-w-xl grid-cols-3 px-2 pt-1.5 pb-3">
        {TABS.map(({ id, label, Icon: TabIcon }) => {
          const Icon = TabIcon;
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 text-sm ${
                active ? 'font-bold text-forest-dark' : 'font-medium text-ink-2'
              }`}
            >
              <span className={`flex h-8 w-16 items-center justify-center rounded-full ${active ? 'bg-forest-tint' : ''}`}>
                <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
