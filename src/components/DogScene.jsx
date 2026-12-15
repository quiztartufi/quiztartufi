import corpo from '../assets/dog/cane-corpo.webp';
import coda from '../assets/dog/cane-coda.webp';
import tartufo from '../assets/dog/tartufo.webp';

// Il cane dell'icona che cerca: trova un tartufo (risposta giusta) o una pigna (risposta sbagliata).
// Il cane è il beagle dell'icona disegnato da solo (sfondo tolto, coda separata per farla scodinzolare);
// il tartufo è ritagliato dall'icona dell'app; la pigna è disegnata nello stesso stile.
// Le animazioni sono in index.css e si fermano se sul telefono è attivo "riduci animazioni".
const PIGNA = `<defs><clipPath id="dog-pigna-clip"><path d="M40 8C62 10 76 38 75 68C74 98 58 120 40 120C22 120 6 98 5 68C4 38 18 10 40 8Z"/></clipPath></defs><path d="M37 10l-3-9h9l-2 9z" fill="#7A4A26" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M40 8C62 10 76 38 75 68C74 98 58 120 40 120C22 120 6 98 5 68C4 38 18 10 40 8Z" fill="#8A5530"/><g clip-path="url(#dog-pigna-clip)"><path d="M15 102C15 116 21 126 28 127C35 126 41 116 41 102Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M22 117Q28 122 34 117" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M39 102C39 116 45 126 52 127C59 126 65 116 65 102Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M46 117Q52 122 58 117" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M4 90C4 104 10 114 17 115C24 114 30 104 30 90Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M11 105Q17 110 23 105" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M27 90C27 104 33 114 40 115C47 114 53 104 53 90Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M34 105Q40 110 46 105" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M50 90C50 104 56 114 63 115C70 114 76 104 76 90Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M57 105Q63 110 69 105" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M-5 76C-5 90 1 100 8 101C15 100 21 90 21 76Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M2 91Q8 96 14 91" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M15 76C15 90 21 100 28 101C35 100 41 90 41 76Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M22 91Q28 96 34 91" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M39 76C39 90 45 100 52 101C59 100 65 90 65 76Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M46 91Q52 96 58 91" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M59 76C59 90 65 100 72 101C79 100 85 90 85 76Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M66 91Q72 96 78 91" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M4 62C4 76 10 86 17 87C24 86 30 76 30 62Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M11 77Q17 82 23 77" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M27 62C27 76 33 86 40 87C47 86 53 76 53 62Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M34 77Q40 82 46 77" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M50 62C50 76 56 86 63 87C70 86 76 76 76 62Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M57 77Q63 82 69 77" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M-5 48C-5 62 1 72 8 73C15 72 21 62 21 48Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M2 63Q8 68 14 63" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M15 48C15 62 21 72 28 73C35 72 41 62 41 48Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M22 63Q28 68 34 63" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M39 48C39 62 45 72 52 73C59 72 65 62 65 48Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M46 63Q52 68 58 63" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M59 48C59 62 65 72 72 73C79 72 85 62 85 48Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M66 63Q72 68 78 63" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M4 34C4 48 10 58 17 59C24 58 30 48 30 34Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M11 49Q17 54 23 49" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M27 34C27 48 33 58 40 59C47 58 53 48 53 34Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M34 49Q40 54 46 49" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M50 34C50 48 56 58 63 59C70 58 76 48 76 34Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M57 49Q63 54 69 49" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M15 20C15 34 21 44 28 45C35 44 41 34 41 20Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M22 35Q28 40 34 35" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M39 20C39 34 45 44 52 45C59 44 65 34 65 20Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M46 35Q52 40 58 35" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M27 6C27 20 33 30 40 31C47 30 53 20 53 6Z" fill="#C08347" stroke="#2B2622" stroke-width="4" stroke-linejoin="round"/><path d="M34 21Q40 26 46 21" fill="none" stroke="#E2AE72" stroke-width="2.6" stroke-linecap="round"/><path d="M60 14C76 40 78 84 62 116L84 124V0Z" fill="#000" opacity=".13"/></g><path d="M40 8C62 10 76 38 75 68C74 98 58 120 40 120C22 120 6 98 5 68C4 38 18 10 40 8Z" fill="none" stroke="#2B2622" stroke-width="6.6" stroke-linejoin="round"/>`;

const DIRT = [
  { dx: -46, dy: -58, r: 7 },
  { dx: -18, dy: -78, r: 5.5 },
  { dx: 12, dy: -70, r: 6.5 },
  { dx: 40, dy: -50, r: 5 },
  { dx: -62, dy: -26, r: 5 },
  { dx: 58, dy: -24, r: 6 },
];

export default function DogScene({ found, width = 200 }) {
  const truffle = found === 'truffle';
  return (
    <svg
      viewBox="-96 40 551 400"
      width={width}
      height={Math.round((width * 400) / 551)}
      role="img"
      aria-label={truffle ? 'Il cane ha trovato un tartufo' : 'Il cane ha trovato una pigna'}
      className={`dog-scene ${truffle ? 'is-truffle' : 'is-cone'}`}
    >
      <defs>
        <clipPath id="dog-ground">
          <rect x="-200" y="0" width="900" height="428" />
        </clipPath>
      </defs>
      <ellipse cx="250" cy="427" rx="185" ry="11" fill="#000" opacity=".1" />
      <ellipse cx="-4" cy="428" rx="62" ry="12" fill="#6E4524" stroke="#2B2622" strokeWidth="6" className="dog-hole" />
      <g className="dog-hop">
        <g className="dog-sniff">
          <image href={coda} width="480" height="470" className="dog-tail" />
          <image href={corpo} width="480" height="470" />
        </g>
      </g>
      <g clipPath="url(#dog-ground)">
        <g className="dog-item">
          {truffle ? (
            <image href={tartufo} x="-48" y="342" width="90" height="84" />
          ) : (
            <g transform="translate(-6 374) rotate(-32) scale(.92) translate(-40 -64)" dangerouslySetInnerHTML={{ __html: PIGNA }} />
          )}
        </g>
      </g>
      <path d="M-66 428a62 12 0 0 0 124 0" fill="#8A5A33" stroke="#2B2622" strokeWidth="6" strokeLinecap="round" className="dog-hole" />
      <g className="dog-dirt">
        {DIRT.map((d, i) => (
          <circle key={i} cx="-4" cy="418" r={d.r} fill="#8A5A33" stroke="#2B2622" strokeWidth="2.5" style={{ '--dx': `${d.dx}px`, '--dy': `${d.dy}px` }} />
        ))}
      </g>
      {truffle && (
        <g className="dog-sparkles" fill="#FFC83D" stroke="#2B2622" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M-62 330l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" />
          <path d="M44 312l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
          <path d="M-20 296l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
        </g>
      )}
    </svg>
  );
}
