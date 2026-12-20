import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, CheckCircle2, Sparkles, TrendingUp, Zap } from 'lucide-react'
import Button from '../ui/Button'
import AvatarStack from '../ui/AvatarStack'
import AnimatedNumber from '../ui/AnimatedNumber'
import SmartImage from '../ui/SmartImage'
import { IMAGES } from '../../lib/images'
import { EASE_OUT } from '../../lib/motion'
import { scrollToSection } from '../../lib/scroll'

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
})

/** Dark hero: drifting glow blobs, dot grid, headline, CTAs and a floating UI collage. */
export default function Hero() {
  return (
    <section className="hero-backdrop relative isolate overflow-hidden pt-16">
      {/* Background: dot grid and drifting glow blobs */}
      <div className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="animate-drift-1 absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-brand-500/30 blur-[110px]" />
        <div className="animate-drift-2 absolute -right-24 top-10 h-[26rem] w-[26rem] rounded-full bg-accent-500/30 blur-[110px]" />
        <div className="animate-drift-3 absolute bottom-[-10rem] left-1/3 h-[22rem] w-[22rem] rounded-full bg-brand-400/20 blur-[100px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8 lg:pb-28 lg:pt-24">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.div {...rise(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-brand-300 backdrop-blur">
              <Sparkles size={14} aria-hidden="true" />
              Smart debt simplification, built in
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            Split bills in seconds.
            <br />
            <span className="gradient-text">Settle up</span> in fewer payments.
          </motion.h1>

          <motion.p {...rise(0.16)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
            Add shared expenses, split them equally, by exact amounts or by percentage, and let SettleUp work out the
            shortest way for everyone to get square.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button to="/groups" size="xl" iconRight={ArrowRight} className="w-full sm:w-auto">
              Get started free
            </Button>
            <Button
              variant="outlineDark"
              size="xl"
              iconRight={ChevronDown}
              onClick={() => scrollToSection('how-it-works')}
              className="w-full sm:w-auto"
            >
              See how it works
            </Button>
          </motion.div>

          <motion.ul
            {...rise(0.32)}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400 lg:justify-start"
          >
            {['No sign-up needed', 'Precise to the paisa', 'Free forever'].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-brand-400" aria-hidden="true" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Collage */}
        <HeroCollage />
      </div>

      {/* Soft fade into the white page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-navy-900/40" aria-hidden="true" />
    </section>
  )
}

function HeroCollage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT }}
      className="relative mx-auto h-[440px] w-full max-w-[540px] sm:h-[500px]"
    >
      {/* Photo */}
      <SmartImage
        src={IMAGES.dining}
        alt="Friends sharing dinner around a table"
        eager
        fallback="brand"
        className="absolute inset-x-6 bottom-14 top-10 rounded-[2rem] shadow-2xl ring-1 ring-white/10 sm:inset-x-12"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
          <div>
            <p className="text-xs font-medium text-white/70">Last night</p>
            <p className="font-display text-sm font-bold">Dinner at Toit · ₹6,480</p>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold backdrop-blur">Split 4 ways</span>
        </div>
      </SmartImage>

      {/* Card 1: Goa trip balance */}
      <motion.div
        initial={{ opacity: 0, x: -24, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: EASE_OUT }}
        className="absolute left-0 top-0 w-[205px] sm:w-[250px]"
      >
        <div className="animate-float glass rounded-2xl border border-white/60 p-4 shadow-float">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Group</p>
              <p className="font-display text-base font-bold text-slate-900">Goa trip 🌴</p>
            </div>
            <AvatarStack names={['Asha Rao', 'Rahul Mehta', 'Kiran', 'Zoya Khan']} size="xs" max={4} />
          </div>
          <div className="mt-3 space-y-2">
            {[
              { name: 'Asha', amt: '+₹2,150', c: 'text-brand-600', w: '78%' },
              { name: 'Rahul', amt: '−₹1,320', c: 'text-debt-500', w: '48%' },
              { name: 'Kiran', amt: '−₹830', c: 'text-debt-500', w: '30%' },
            ].map((r) => (
              <div key={r.name} className="flex items-center gap-2 text-xs">
                <span className="w-10 font-medium text-slate-600">{r.name}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <span
                    className={`block h-full rounded-full ${r.c.includes('brand') ? 'bg-brand-500' : 'bg-debt-500/80'}`}
                    style={{ width: r.w }}
                  />
                </span>
                <span className={`money w-14 text-right font-semibold ${r.c}`}>{r.amt}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Card 2: You are owed */}
      <motion.div
        initial={{ opacity: 0, x: 24, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease: EASE_OUT }}
        className="absolute right-0 top-[150px] sm:top-28"
      >
        <div className="animate-float glass rounded-2xl border border-white/60 p-4 shadow-float [animation-delay:-2s]">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <TrendingUp size={16} aria-hidden="true" />
            </span>
            <p className="text-xs font-semibold text-slate-500">You are owed</p>
          </div>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-brand-600">
            <AnimatedNumber value={4250} duration={1.6} />
          </p>
          <p className="text-[11px] font-medium text-slate-400">across 3 groups</p>
        </div>
      </motion.div>

      {/* Chip: Simplified */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9, ease: EASE_OUT }}
        className="absolute bottom-0 left-2 sm:left-4"
      >
        <div className="animate-float flex items-center gap-2.5 rounded-full bg-navy-800/90 py-2 pl-2 pr-4 text-sm font-semibold text-white shadow-float ring-1 ring-white/10 backdrop-blur [animation-delay:-4s]">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 shadow-glow">
            <Zap size={14} aria-hidden="true" />
          </span>
          Simplified: <span className="text-brand-300">2 payments</span>
          <span className="text-xs font-medium text-slate-400 line-through">5</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
