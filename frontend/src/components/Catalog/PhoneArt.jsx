const shades = [
  [/black|charcoal|obsidian|graphite|midnight|onyx|shadow/i, '#27272a'],
  [/white|silver|feather|pearl|snow|frost|star/i, '#d4d4d8'],
  [/blue|navy|azure|ocean|aqua|teal|cyan|sky/i, '#3b82f6'],
  [/green|mint|olive|forest|lime|emerald/i, '#22c55e'],
  [/gold|champagne|sunrise|yellow|beige|sand|titanium/i, '#d4a94f'],
  [/purple|violet|voilet|lavender|lilac/i, '#8b5cf6'],
  [/pink|rose|peach|coral/i, '#f472b6'],
  [/red|orange|sunset|crimson/i, '#f97316'],
  [/grey|gray|gery|stone|mist/i, '#9ca3af'],
  [/brown|bronze|copper/i, '#92684a'],
];

export const shade = (color) => (shades.find(([re]) => re.test(color)) || [null, '#0f766e'])[1];

const PhoneArt = ({ color, keypad, className }) => (
  <svg viewBox="0 0 100 160" className={className} role="img" aria-label={`Phone illustration, ${color}`}>
    {keypad ? (
      <>
        <rect x="24" y="8" width="52" height="144" rx="12" fill={shade(color)} />
        <rect x="30" y="18" width="40" height="52" rx="3" fill="#cffafe" />
        <rect x="38" y="76" width="24" height="8" rx="4" fill="#fff" opacity="0.8" />
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => (
          <rect key={`${r}-${c}`} x={31 + c * 14} y={92 + r * 13} width="10" height="8" rx="3" fill="#fff" opacity="0.8" />
        )))}
      </>
    ) : (
      <>
        <rect x="12" y="4" width="76" height="152" rx="14" fill={shade(color)} />
        <rect x="17" y="10" width="66" height="140" rx="9" fill="#0f172a" />
        <circle cx="50" cy="19" r="3" fill="#334155" />
        <path d="M17 112 C40 88 62 128 83 96 L83 141 Q83 150 74 150 L26 150 Q17 150 17 141 Z" fill={shade(color)} opacity="0.55" />
      </>
    )}
  </svg>
);

export default PhoneArt;
