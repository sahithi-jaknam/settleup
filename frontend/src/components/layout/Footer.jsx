import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Logo from './Logo'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Groups', to: '/groups' },
      { label: 'How it works', to: '/#how-it-works' },
      { label: 'Features', to: '/#features' },
    ],
  },
  {
    title: 'Split modes',
    links: [
      { label: 'Equal split', to: '/#features' },
      { label: 'Exact amounts', to: '/#features' },
      { label: 'Percentages', to: '/#features' },
    ],
  },
]

/** Dark navy site footer. */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 text-slate-400">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[36rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="col-span-2 max-w-sm md:col-span-1">
            <Logo tone="light" />
            <p className="mt-4 text-sm leading-relaxed">
              Split group bills in seconds, then clear every debt with the fewest payments. Built for trips,
              flatmates and dinners that end with “I’ll pay you back”.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="transition-colors hover:text-brand-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SettleUp. All balances calculated, never stored.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart size={12} className="fill-debt-500 text-debt-500" aria-label="love" /> for friends who split
            the bill
          </p>
        </div>
      </div>
    </footer>
  )
}
