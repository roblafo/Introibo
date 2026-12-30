/** Small drawn ornaments, so no page depends on a picture loading. */

export function Cross({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="currentColor">
      <path d="M6.8 1h6.4l-1.9 7.7L19 6.8v6.4l-7.7-1.9L13.2 19H6.8l1.9-7.7L1 13.2V6.8l7.7 1.9z" />
    </svg>
  );
}

/** A hairline rule broken by a cross. */
export function Rule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-gold ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-hairline" />
      <Cross className="size-3.5" />
      <span className="h-px flex-1 bg-hairline" />
    </div>
  );
}

const LEAF = "M0 0c6-9 17-10 23-4-7 0-9 3-8 7-5-4-10-4-15-3z";

/** An illuminated initial: a parchment letter on burgundy, framed with vine-work. */
export function Versal({ letter, className = "" }: { letter: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" fill="#6B1D2A" />
      <rect x="4" y="4" width="92" height="92" fill="none" stroke="#B8964A" strokeWidth="1.5" />
      <g fill="none" stroke="#B8964A" strokeWidth="1.3" opacity=".9">
        <path d="M8 60C10 28 30 10 62 8M92 40C90 72 70 90 38 92" />
        <path d="M22 24c-5 1-8-2-8-5s4-5 7-3M78 76c5-1 8 2 8 5s-4 5-7 3" />
      </g>
      <g fill="#B8964A">
        <path d={LEAF} transform="translate(15 44) rotate(-68) scale(.7)" />
        <path d={LEAF} transform="translate(40 15) rotate(-20) scale(.7)" />
        <path d={LEAF} transform="translate(85 56) rotate(112) scale(.7)" />
        <path d={LEAF} transform="translate(60 85) rotate(160) scale(.7)" />
      </g>
      <text
        x="50"
        y="73"
        textAnchor="middle"
        fontSize="70"
        fontWeight="600"
        fontFamily="'Cormorant Garamond Variable', Georgia, serif"
        fill="#FAF7F0"
      >
        {letter}
      </text>
    </svg>
  );
}

/** Stands in for a painting that has not loaded: a cross in a panelled border. */
export function PanelFallback() {
  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      aria-hidden="true"
    >
      <rect width="400" height="200" fill="#6B1D2A" />
      <g fill="none" stroke="#B8964A">
        <rect x="14" y="14" width="372" height="172" strokeWidth="1.5" />
        <rect x="20" y="20" width="360" height="160" strokeWidth=".6" />
        <path d="M14 44c18 0 30-12 30-30M386 44c-18 0-30-12-30-30M14 156c18 0 30 12 30 30M386 156c-18 0-30 12-30 30" />
        <circle cx="200" cy="100" r="52" strokeWidth="1.2" />
        <circle cx="200" cy="100" r="47" strokeWidth=".6" />
      </g>
      <path
        d="M195 60h10l-2.5 37.5L240 95v10l-37.5-2.5L205 140h-10l2.5-37.5L160 105V95l37.5 2.5z"
        fill="#B8964A"
      />
    </svg>
  );
}
