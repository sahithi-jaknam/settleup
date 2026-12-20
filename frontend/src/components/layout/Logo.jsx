import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

/** SettleUp logo mark + wordmark. `tone="light"` for dark backgrounds. */
export default function Logo({ tone = 'dark', className, to = '/' }) {
  return (
    <Link to={to} className={cn('group inline-flex items-center gap-2.5 rounded-lg', className)} aria-label="SettleUp home">
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105" />
      <span
        className={cn(
          'font-display text-lg font-extrabold tracking-tight',
          tone === 'light' ? 'text-white' : 'text-slate-900',
        )}
      >
        Settle<span className="text-brand-500">Up</span>
      </span>
    </Link>
  )
}

export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#logo-g)" />
      <path
        d="M10 12.5c0-2 1.8-3.5 4.6-3.5h6.4M22 19.5c0 2-1.8 3.5-4.6 3.5H11"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M18.5 6.5 21.5 9l-3 2.5M13.5 20.5 10.5 23l3 2.5"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}
