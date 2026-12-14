// Decorative SVGs. All motion is CSS (see globals.css), so these stay server components.

export function PlasmaGlobe() {
  return (
    <svg className="globe" role="img" aria-label="Animated plasma globe" viewBox="0 0 360 400" fill="none">
      <circle cx="180" cy="170" r="150" stroke="var(--line-2)" strokeWidth="1.5" />
      <circle cx="180" cy="170" r="149" stroke="var(--plasma)" strokeOpacity=".18" strokeWidth="10" />
      <g stroke="var(--arc)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="arc" d="M180 170 L150 132 L164 118 L120 72 L112 40" />
        <path className="arc d1" stroke="var(--spark)" d="M180 170 L222 150 L230 166 L280 128 L318 120" />
        <path className="arc d2" d="M180 170 L196 214 L180 228 L210 276 L214 316" />
        <path className="arc d3" d="M180 170 L132 186 L124 172 L74 204 L40 196" />
        <path className="arc d4" stroke="var(--spark)" d="M180 170 L206 120 L196 104 L236 62 L248 32" />
        <path className="arc d5" d="M180 170 L150 212 L162 226 L118 262 L102 296" />
        <path className="arc d6" stroke="var(--spark)" d="M180 170 L232 200 L224 214 L284 236 L320 232" />
      </g>
      <circle className="core" cx="180" cy="170" r="24" fill="var(--plasma)" />
      <circle cx="180" cy="170" r="10" fill="#FFFFFF" />
      <path d="M120 318 L240 318 L262 372 L98 372 Z" fill="var(--base)" stroke="var(--line-2)" />
      <text x="180" y="394" textAnchor="middle" fill="var(--dim)" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="2">
        EST. 1998 · RESONATING SINCE 2020
      </text>
    </svg>
  );
}

export function Wire() {
  return (
    <svg className="circuit-wire" aria-hidden="true" viewBox="0 0 24 720" preserveAspectRatio="none" fill="none">
      <line x1="12" y1="0" x2="12" y2="720" stroke="var(--line)" strokeWidth="2" />
      <line className="wire" x1="12" y1="0" x2="12" y2="720" stroke="var(--arc)" strokeWidth="3" />
    </svg>
  );
}

export function FooterArcs() {
  return (
    <svg className="footer-arcs" aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none" fill="none" stroke="var(--arc)" strokeWidth="2" strokeLinejoin="round">
      <path className="arc" d="M0 30 L140 22 L170 40 L320 18 L360 34 L520 26 L560 44 L720 20 L760 36 L900 24 L940 40 L1080 22 L1200 30" />
      <path className="arc d3" stroke="var(--spark)" d="M0 30 L120 40 L180 20 L300 38 L380 22 L500 36 L580 18 L700 40 L780 24 L920 36 L980 20 L1100 38 L1200 30" />
    </svg>
  );
}

const ICONS = {
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  chart: (
    <>
      <path d="M3 17l5-6 4 4 8-9" />
      <path d="M15 6h5v5" />
    </>
  ),
  language: (
    <>
      <path d="M4 5h10M9 3v2M6 5c1 4 4 7 7 8M12 5c-1 4-4 7-7 8" />
      <path d="M13 21l4-9 4 9M14.5 18h5" />
    </>
  ),
  ball: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7l4 3-1.5 5h-5L8 10z" />
    </>
  ),
};

export function Icon({ name, color }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      {ICONS[name]}
    </svg>
  );
}
