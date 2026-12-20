import { motion } from 'framer-motion'
import { Activity, Divide, History, Percent, ShieldCheck, Zap } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeRise, staggerContainer } from '../../lib/motion'
import { cn } from '../../lib/cn'

const FEATURES = [
  {
    icon: Divide,
    title: 'Three ways to split',
    text: 'Equal, exact amounts or percentages. Mix them across expenses however the night went.',
    tone: 'brand',
  },
  {
    icon: Zap,
    title: 'Fewest payments',
    text: 'Our simplifier matches the biggest debtor with the biggest creditor until everyone is square.',
    tone: 'accent',
  },
  {
    icon: Activity,
    title: 'Live balances',
    text: 'Balances are never stored. They are recalculated from the source of truth every time.',
    tone: 'brand',
  },
  {
    icon: Percent,
    title: 'Precise to the paisa',
    text: 'Money is handled with fixed two-decimal precision. Leftover paisa never goes missing.',
    tone: 'accent',
  },
  {
    icon: History,
    title: 'Settlement history',
    text: 'Record every payment between friends and keep a clear trail of who paid back whom.',
    tone: 'brand',
  },
  {
    icon: ShieldCheck,
    title: 'Validated inputs',
    text: 'Exact splits must match the total and percentages must reach 100. Mistakes are caught early.',
    tone: 'accent',
  },
]

const toneClass = {
  brand: 'bg-brand-50 text-brand-600 ring-brand-100 group-hover:bg-brand-500 group-hover:text-white',
  accent: 'bg-accent-50 text-accent-600 ring-accent-100 group-hover:bg-accent-500 group-hover:text-white',
}

export default function Features() {
  return (
    <section id="features" className="relative scroll-mt-20 overflow-hidden bg-page py-20 sm:py-28">
      <div className="dot-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything a shared wallet needs"
          subtitle="Calm, precise and fast. Built so nobody has to be the group accountant again."
        />
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => (
            <motion.article key={f.title} variants={fadeRise} className="group card card-hover p-6">
              <span
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-colors duration-300',
                  toneClass[f.tone],
                )}
              >
                <f.icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
