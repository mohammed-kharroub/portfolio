import type { Project } from '../data'

/** Procedurally generated futuristic cover art: a browser-window mock with a themed glyph. */
export default function ProjectCover({ p }: { p: Project }) {
  const a = `hsl(${p.hue} 95% 60%)`
  const b = `hsl(${(p.hue + 60) % 360} 90% 60%)`
  const id = p.id
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#060a1c" />
          <stop offset="1" stopColor={`hsl(${p.hue} 60% 12%)`} />
        </linearGradient>
        <linearGradient id={`ac-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <radialGradient id={`gl-${id}`} cx="0.7" cy="0.3" r="0.6">
          <stop offset="0" stopColor={a} stopOpacity="0.45" />
          <stop offset="1" stopColor={a} stopOpacity="0" />
        </radialGradient>
        <pattern id={`gr-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke={a} strokeOpacity="0.12" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="400" height="250" fill={`url(#bg-${id})`} />
      <rect width="400" height="250" fill={`url(#gr-${id})`} />
      <rect width="400" height="250" fill={`url(#gl-${id})`} />

      {/* browser window */}
      <g transform="translate(40 34)">
        <rect width="230" height="170" rx="10" fill="#0a1028" fillOpacity="0.85" stroke={`url(#ac-${id})`} strokeOpacity="0.7" />
        <circle cx="14" cy="13" r="3.5" fill="#ff5f57" />
        <circle cx="25" cy="13" r="3.5" fill="#febc2e" />
        <circle cx="36" cy="13" r="3.5" fill="#28c840" />
        <rect x="50" y="8" width="120" height="10" rx="5" fill="#ffffff" fillOpacity="0.07" />
        <line x1="0" y1="26" x2="230" y2="26" stroke="#ffffff" strokeOpacity="0.08" />
        <rect x="14" y="40" width="90" height="10" rx="3" fill={`url(#ac-${id})`} />
        <rect x="14" y="58" width="130" height="5" rx="2" fill="#ffffff" fillOpacity="0.25" />
        <rect x="14" y="68" width="110" height="5" rx="2" fill="#ffffff" fillOpacity="0.15" />
        <rect x="14" y="84" width="50" height="14" rx="7" fill={a} fillOpacity="0.9" />
        <rect x="14" y="112" width="62" height="44" rx="6" fill="#ffffff" fillOpacity="0.05" stroke={a} strokeOpacity="0.3" />
        <rect x="84" y="112" width="62" height="44" rx="6" fill="#ffffff" fillOpacity="0.05" stroke={a} strokeOpacity="0.3" />
        <rect x="154" y="112" width="62" height="44" rx="6" fill="#ffffff" fillOpacity="0.05" stroke={a} strokeOpacity="0.3" />
        <rect x="156" y="36" width="60" height="62" rx="8" fill={a} fillOpacity="0.08" />
      </g>

      {/* glyph orb */}
      <g transform="translate(300 128)">
        <circle r="62" fill="none" stroke={a} strokeOpacity="0.25" strokeDasharray="3 6" />
        <circle r="46" fill="#060a1c" stroke={`url(#ac-${id})`} strokeWidth="1.5" />
        <g stroke={`url(#ac-${id})`} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <Glyph kind={p.glyph} />
        </g>
      </g>
      <text x="22" y="236" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={a} fillOpacity="0.7" letterSpacing="2">
        {`// ${p.id.toUpperCase()}.EXE`}
      </text>
    </svg>
  )
}

function Glyph({ kind }: { kind: Project['glyph'] }) {
  switch (kind) {
    case 'lms':
      return (<><path d="M-22 -6 0 -16 22 -6 0 4Z" /><path d="M-13 -1v10c0 4 26 4 26 0V-1" /><path d="M22 -6v14" /></>)
    case 'shop':
      return (<><path d="M-22 -14h6l5 22h22l5 -16h-30" /><circle cx="-6" cy="16" r="3" /><circle cx="12" cy="16" r="3" /></>)
    case 'cube':
      return (<><path d="M0 -22 20 -11v22L0 22-20 11v-22Z" /><path d="M-20 -11 0 0 20 -11M0 0v22" /></>)
    case 'car':
      return (<><path d="M-24 6v-6l6-12h28l8 12h6v6" /><path d="M-24 6h48" /><circle cx="-12" cy="10" r="5" /><circle cx="12" cy="10" r="5" /></>)
    case 'home':
      return (<><path d="M-20 -2 0 -20 20 -2" /><path d="M-15 -6v24h30V-6" /><path d="M-5 18V6h10v12" /></>)
    case 'wash':
      return (<><rect x="-18" y="-22" width="36" height="44" rx="4" /><circle cx="0" cy="4" r="11" /><path d="M-6 6c3-3 6 3 12 0" /><path d="M-12 -15h6" /></>)
    case 'skip':
      return (<><path d="M-18 -14 2 0-18 14Z" /><path d="M2 -14 22 0 2 14Z" /></>)
    case 'grab':
      return (<><path d="M0 -20v28" /><path d="M-12 -4 0 8 12 -4" /><path d="M-20 14v6h40v-6" /></>)
    case 'game':
      return (<><path d="M-22 -6c0-8 44-8 44 0l-4 18c-1 5-8 5-10 0l-3-5h-10l-3 5c-2 5-9 5-10 0Z" /><path d="M-12 0v8M-16 4h8" /><circle cx="11" cy="2" r="1.5" /><circle cx="15" cy="6" r="1.5" /></>)
    case 'bot':
      return (<><rect x="-16" y="-12" width="32" height="26" rx="6" /><circle cx="-6" cy="0" r="3" /><circle cx="6" cy="0" r="3" /><path d="M0 -12v-8M-6 8h12" /></>)
  }
}
