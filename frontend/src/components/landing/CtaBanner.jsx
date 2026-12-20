import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import { SplitBillIllustration } from '../ui/Illustrations'
import { EASE_OUT } from '../../lib/motion'

export default function CtaBanner() {
  return (
    <section className="bg-white px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="hero-backdrop relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-6 py-14 shadow-float sm:px-12 sm:py-16 lg:px-16"
      >
        <div className="dot-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="animate-drift-1 absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-brand-500/30 blur-[90px]" aria-hidden="true" />
        <div className="animate-drift-2 absolute -bottom-24 right-10 -z-10 h-72 w-72 rounded-full bg-accent-500/30 blur-[90px]" aria-hidden="true" />

        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to <span className="gradient-text">settle up</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-slate-300 sm:text-lg lg:mx-0">
              Start a group in ten seconds. Add the bills, and we will tell everyone exactly who to pay.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button to="/groups" size="xl" iconRight={ArrowRight} className="w-full sm:w-auto">
                Create your first group
              </Button>
              <Button to="/groups" variant="outlineDark" size="xl" className="w-full sm:w-auto">
                Browse groups
              </Button>
            </div>
          </div>
          <SplitBillIllustration className="mx-auto w-full max-w-sm drop-shadow-2xl" />
        </div>
      </motion.div>
    </section>
  )
}
