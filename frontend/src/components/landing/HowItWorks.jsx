import { motion } from 'framer-motion'
import { HandCoins, Receipt, Scale, Users } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeRise, staggerContainer } from '../../lib/motion'

const STEPS = [
  {
    icon: Users,
    title: 'Create a group',
    text: 'Name it “Goa trip” or “Flat 402” and add everyone by name. No accounts, no invites.',
  },
  {
    icon: Receipt,
    title: 'Add expenses',
    text: 'Log who paid and split it equally, by exact amounts or by percentage. Every paisa is accounted for.',
  },
  {
    icon: Scale,
    title: 'See live balances',
    text: 'Balances are calculated on the fly from every expense and payment, so they are never out of date.',
  },
  {
    icon: HandCoins,
    title: 'Settle up',
    text: 'SettleUp finds the fewest payments to clear all debts. Record them and watch the group go green.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From receipt to settled in four steps"
          subtitle="No spreadsheets, no awkward maths at the end of the trip."
        />

        <motion.ol
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Connector line on desktop */}
          <div
            className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-gradient-to-r from-brand-200 via-accent-200 to-brand-200 lg:block"
            aria-hidden="true"
          />
          {STEPS.map((step, i) => (
            <motion.li key={step.title} variants={fadeRise} className="relative">
              <div className="card card-hover h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                    <step.icon size={26} aria-hidden="true" />
                  </span>
                  <span className="font-display text-5xl font-extrabold text-slate-100" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
