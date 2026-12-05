// Simple decorative SVG illustrations (colours follow the CSS theme variables)
const Magnifier = ({ x, y, r = 46 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="rgba(255,255,255,.55)" stroke="#2a1b14" strokeWidth="7" />
    <path d={`M${r * 0.7} ${r * 0.7} L${r * 1.7} ${r * 1.7}`} stroke="#2a1b14" strokeWidth="12" strokeLinecap="round" />
    <path d={`M${-r * 0.5} ${-r * 0.1} A${r * 0.55} ${r * 0.55} 0 0 1 ${-r * 0.05} ${-r * 0.5}`} stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
);

const Pin = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 40C-22 14 -26 6 -26 -4a26 26 0 0 1 52 0C26 6 22 14 0 40Z" fill="#e4572e" />
    <circle cy="-4" r="9" fill="#fff" />
  </g>
);

export default function Illustration({ variant = 'backpack' }) {
  return (
    <svg className="illustration" viewBox="0 0 420 320" role="img" aria-label="Decorative illustration">
      <circle cx="215" cy="165" r="135" fill="#fbd9c2" opacity=".75" />
      <path d="M60 250C130 330 300 300 380 190" fill="none" stroke="#e4572e" strokeWidth="1.5" strokeDasharray="4 6" opacity=".7" />
      <path d="M338 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#e4572e" />
      <path d="M70 95l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#e4572e" opacity=".7" />

      {variant === 'backpack' && (
        <g>
          <rect x="165" y="70" width="130" height="165" rx="48" fill="#f4e4d3" stroke="#d9bfa6" strokeWidth="2" />
          <path d="M200 70a30 30 0 0 1 60 0" fill="none" stroke="#a8683c" strokeWidth="8" strokeLinecap="round" />
          <rect x="185" y="150" width="90" height="62" rx="20" fill="#ecd5bd" stroke="#d9bfa6" strokeWidth="2" />
          <rect x="205" y="172" width="50" height="8" rx="4" fill="#a8683c" />
          <path d="M175 118c26-12 84-12 110 0" fill="none" stroke="#a8683c" strokeWidth="6" strokeLinecap="round" />
          <Magnifier x={190} y={205} r={44} />
        </g>
      )}

      {variant === 'phone' && (
        <g>
          <rect x="235" y="40" width="120" height="230" rx="26" fill="#fff" stroke="#2a1b14" strokeWidth="7" />
          <rect x="250" y="62" width="90" height="170" rx="12" fill="#fde7d6" />
          <Pin x={295} y={130} />
          <Magnifier x={230} y={215} r={40} />
        </g>
      )}

      {variant === 'bottle' && (
        <g>
          <rect x="190" y="105" width="70" height="170" rx="22" fill="#2a1b14" />
          <rect x="203" y="70" width="44" height="38" rx="9" fill="#3b2a21" />
          <rect x="198" y="52" width="54" height="22" rx="10" fill="#2a1b14" />
          <rect x="203" y="150" width="8" height="90" rx="4" fill="#fff" opacity=".18" />
          <Pin x={330} y={90} />
        </g>
      )}
    </svg>
  );
}
