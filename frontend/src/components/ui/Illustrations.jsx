/**
 * Hand-drawn inline SVG illustrations, so empty states and the hero look good
 * even offline. All use the design tokens' emerald / indigo / slate palette.
 */

function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-brand`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#34D399" />
        <stop offset="1" stopColor="#059669" />
      </linearGradient>
      <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#A5B4FC" />
        <stop offset="1" stopColor="#6366F1" />
      </linearGradient>
      <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#D1FAE5" />
        <stop offset="1" stopColor="#ECFDF5" stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}

/** People around a shared table: for "no groups yet". */
export function GroupsIllustration({ className }) {
  const id = 'il-groups'
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <Defs id={id} />
      <circle cx="100" cy="78" r="70" fill={`url(#${id}-halo)`} />
      <ellipse cx="100" cy="98" rx="58" ry="16" fill="#E2E8F0" />
      <ellipse cx="100" cy="94" rx="58" ry="16" fill="#fff" stroke="#CBD5E1" />
      <circle cx="84" cy="92" r="7" fill="#FDE68A" stroke="#F59E0B" />
      <rect x="104" y="86" width="20" height="12" rx="3" fill="#C7D2FE" stroke="#818CF8" />
      {/* people */}
      <circle cx="52" cy="56" r="11" fill={`url(#${id}-brand)`} />
      <path d="M36 86c0-11 7-18 16-18s16 7 16 18" fill={`url(#${id}-brand)`} opacity="0.85" />
      <circle cx="100" cy="40" r="11" fill={`url(#${id}-accent)`} />
      <path d="M84 70c0-11 7-18 16-18s16 7 16 18" fill={`url(#${id}-accent)`} opacity="0.85" />
      <circle cx="148" cy="56" r="11" fill="#FDA4AF" />
      <path d="M132 86c0-11 7-18 16-18s16 7 16 18" fill="#FB7185" opacity="0.85" />
      {/* plus bubble */}
      <circle cx="168" cy="26" r="13" fill="#fff" stroke="#A7F3D0" strokeWidth="2" />
      <path d="M168 20v12M162 26h12" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/** A receipt with coins: for "no expenses yet". */
export function ReceiptIllustration({ className }) {
  const id = 'il-receipt'
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <Defs id={id} />
      <circle cx="100" cy="76" r="68" fill={`url(#${id}-halo)`} />
      <path
        d="M66 22h68v104l-8.5-6-8.5 6-8.5-6-8.5 6-8.5-6-8.5 6-8.5-6-8.5 6z"
        fill="#fff"
        stroke="#CBD5E1"
        strokeLinejoin="round"
      />
      <rect x="78" y="36" width="44" height="6" rx="3" fill="#E2E8F0" />
      <rect x="78" y="52" width="28" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="112" y="52" width="10" height="5" rx="2.5" fill="#A7F3D0" />
      <rect x="78" y="64" width="24" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="112" y="64" width="10" height="5" rx="2.5" fill="#A7F3D0" />
      <rect x="78" y="76" width="30" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="112" y="76" width="10" height="5" rx="2.5" fill="#A7F3D0" />
      <path d="M78 92h44" stroke="#CBD5E1" strokeDasharray="3 3" />
      <rect x="78" y="100" width="18" height="6" rx="3" fill="#94A3B8" />
      <rect x="104" y="100" width="18" height="6" rx="3" fill={`url(#${id}-brand)`} />
      <g>
        <ellipse cx="150" cy="112" rx="16" ry="6" fill="#D97706" />
        <ellipse cx="150" cy="106" rx="16" ry="6" fill="#FBBF24" />
        <ellipse cx="150" cy="100" rx="16" ry="6" fill="#FCD34D" stroke="#F59E0B" />
        <text x="150" y="103.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#B45309">₹</text>
      </g>
      <circle cx="46" cy="44" r="12" fill={`url(#${id}-accent)`} opacity="0.9" />
      <path d="M41 44h10M46 39v10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/** Balanced scale: for balances. */
export function BalanceIllustration({ className }) {
  const id = 'il-balance'
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <Defs id={id} />
      <circle cx="100" cy="76" r="68" fill={`url(#${id}-halo)`} />
      <rect x="96" y="34" width="8" height="84" rx="4" fill="#94A3B8" />
      <rect x="72" y="116" width="56" height="10" rx="5" fill="#64748B" />
      <path d="M44 48h112" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="44" r="8" fill={`url(#${id}-brand)`} />
      <path d="M52 50l-16 34M52 50l16 34M148 50l-16 34M148 50l16 34" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M30 84h44a22 10 0 0 1-44 0z" fill={`url(#${id}-brand)`} />
      <path d="M126 84h44a22 10 0 0 1-44 0z" fill={`url(#${id}-accent)`} />
      <circle cx="52" cy="78" r="6" fill="#FCD34D" stroke="#F59E0B" />
      <circle cx="148" cy="78" r="6" fill="#FCD34D" stroke="#F59E0B" />
    </svg>
  )
}

/** Arrows converging into fewer arrows: for "simplify debts". */
export function SimplifyIllustration({ className }) {
  const id = 'il-simplify'
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <Defs id={id} />
      <circle cx="100" cy="76" r="68" fill={`url(#${id}-halo)`} />
      <g fill="none" strokeWidth="2.5" strokeLinecap="round" stroke="#CBD5E1" strokeDasharray="4 5">
        <path d="M40 40C80 40 70 76 100 76" />
        <path d="M40 76h60" />
        <path d="M40 112c40 0 30-36 60-36" />
      </g>
      <path d="M100 76h52" stroke={`url(#${id}-brand)`} strokeWidth="5" strokeLinecap="round" />
      <path d="M146 66l12 10-12 10" fill="none" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="40" r="10" fill="#FDA4AF" />
      <circle cx="36" cy="76" r="10" fill={`url(#${id}-accent)`} />
      <circle cx="36" cy="112" r="10" fill="#FCD34D" />
      <circle cx="100" cy="76" r="9" fill="#fff" stroke="#10B981" strokeWidth="3" />
      <circle cx="172" cy="76" r="12" fill={`url(#${id}-brand)`} />
    </svg>
  )
}

/** Check mark in a shield of confetti: for "all settled up". */
export function SettledIllustration({ className }) {
  const id = 'il-settled'
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <Defs id={id} />
      <circle cx="100" cy="76" r="68" fill={`url(#${id}-halo)`} />
      <circle cx="100" cy="76" r="38" fill={`url(#${id}-brand)`} />
      <circle cx="100" cy="76" r="46" fill="none" stroke="#A7F3D0" strokeWidth="2" strokeDasharray="2 6" />
      <path d="M82 77l12 12 24-26" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="34" y="34" width="8" height="8" rx="2" fill="#818CF8" transform="rotate(20 38 38)" />
      <rect x="158" y="44" width="7" height="7" rx="2" fill="#FBBF24" transform="rotate(-15 161 47)" />
      <circle cx="160" cy="112" r="4" fill="#FB7185" />
      <circle cx="44" cy="110" r="4" fill="#34D399" />
      <path d="M150 24l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#A5B4FC" />
    </svg>
  )
}

/** Lost map pin: for 404. */
export function NotFoundIllustration({ className }) {
  const id = 'il-404'
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <Defs id={id} />
      <circle cx="100" cy="76" r="68" fill={`url(#${id}-halo)`} />
      <path d="M30 112l40-14 60 14 40-14" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5 5" />
      <path
        d="M100 24c-17 0-30 13-30 29 0 22 30 51 30 51s30-29 30-51c0-16-13-29-30-29z"
        fill={`url(#${id}-accent)`}
      />
      <circle cx="100" cy="53" r="11" fill="#fff" />
      <text x="100" y="57.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6366F1">?</text>
      <ellipse cx="100" cy="114" rx="18" ry="4" fill="#E2E8F0" />
    </svg>
  )
}

/**
 * "Split the bill" hero graphic: one bill flowing into three equal shares.
 * Designed for dark backgrounds.
 */
export function SplitBillIllustration({ className }) {
  const id = 'il-split'
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden="true">
      <Defs id={id} />
      <rect x="110" y="14" width="100" height="64" rx="14" fill="#111A2E" stroke="rgba(255,255,255,0.12)" />
      <rect x="124" y="30" width="40" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
      <text x="124" y="62" fontSize="18" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans, sans-serif">
        ₹3,600
      </text>
      <g fill="none" stroke={`url(#${id}-brand)`} strokeWidth="2.5" strokeLinecap="round">
        <path d="M160 78v26M160 104C160 122 60 112 60 136M160 104c0 18 100 8 100 32M160 104v32" />
      </g>
      {[60, 160, 260].map((x, i) => (
        <g key={x}>
          <rect x={x - 44} y="136" width="88" height="62" rx="14" fill="#fff" />
          <circle cx={x - 22} cy="160" r="10" fill={i === 1 ? `url(#${id}-accent)` : i === 0 ? `url(#${id}-brand)` : '#FB7185'} />
          <rect x={x - 6} y="154" width="30" height="5" rx="2.5" fill="#E2E8F0" />
          <text x={x} y="188" textAnchor="middle" fontSize="13" fontWeight="800" fill="#059669" fontFamily="Plus Jakarta Sans, sans-serif">
            ₹1,200
          </text>
        </g>
      ))}
    </svg>
  )
}
