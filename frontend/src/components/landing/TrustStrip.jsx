import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Activity, Layers, Route } from 'lucide-react'
import AnimatedNumber from '../ui/AnimatedNumber'
import { fadeRise, staggerContainer } from '../../lib/motion'

const STATS = [
  { icon: Layers, value: 3, suffix: '', label: 'split modes', note: 'Equal, exact or percentage' },
  { icon: Route, value: 60, suffix: '%', label: 'fewer payments', note: 'e.g. 5 IOUs become just 2 transfers' },
  { icon: Activity, value: 0, suffix: '', label: 'stale balances', note: 'Live, recalculated on every change' },
]

/** Three animated stats right under the hero. */
export default function TrustStrip() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="relative border-b border-slate-100 bg-white">
      <motion.div
        ref={ref}
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8"
      >
        {STATS.map((s) => (
          <motion.div key={s.label} variants={fadeRise} className="flex items-center gap-4 sm:justify-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-accent-50 text-brand-600 ring-1 ring-brand-100">
              <s.icon size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
                <AnimatedNumber
                  value={inView ? s.value : 0}
                  duration={1.4}
                  format={(v) => `${Math.round(v)}${s.suffix}`}
                />{' '}
                <span className="text-base font-bold text-slate-700">{s.label}</span>
              </p>
              <p className="text-sm text-slate-500">{s.note}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
