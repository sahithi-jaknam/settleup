import { motion } from 'framer-motion'
import { Building2, Home, Mountain, UtensilsCrossed } from 'lucide-react'
import SectionHeading from './SectionHeading'
import SmartImage from '../ui/SmartImage'
import { IMAGES } from '../../lib/images'
import { fadeRise, staggerContainer } from '../../lib/motion'

const CASES = [
  { title: 'Group trips', text: 'Fuel, stays and snacks', icon: Mountain, src: IMAGES.trip, alt: 'Friends hiking on a mountain trip', fallback: 'brand' },
  { title: 'Flatmates', text: 'Rent, Wi-Fi and groceries', icon: Home, src: IMAGES.apartment, alt: 'Bright shared apartment living room', fallback: 'accent' },
  { title: 'Dinners out', text: 'One bill, many plates', icon: UtensilsCrossed, src: IMAGES.restaurant, alt: 'Busy restaurant with warm lights', fallback: 'brand' },
  { title: 'City weekends', text: 'Cabs, tickets and coffee', icon: Building2, src: IMAGES.city, alt: 'City skyline at dusk', fallback: 'accent' },
]

export default function UseCases() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Made for real life"
          title="Every shared moment, settled"
          subtitle="Whether it is a weekend getaway or the monthly rent, SettleUp keeps it fair."
        />
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CASES.map((c) => (
            <motion.div key={c.title} variants={fadeRise} className="group">
              <SmartImage
                src={c.src}
                alt={c.alt}
                fallback={c.fallback}
                className="aspect-[4/5] rounded-2xl shadow-card ring-1 ring-slate-200 transition-shadow duration-300 group-hover:shadow-card-hover"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                    <c.icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">{c.title}</h3>
                  <p className="text-sm text-white/75">{c.text}</p>
                </div>
              </SmartImage>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
