import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/landing/Hero'
import TrustStrip from '../components/landing/TrustStrip'
import HowItWorks from '../components/landing/HowItWorks'
import Features from '../components/landing/Features'
import UseCases from '../components/landing/UseCases'
import CtaBanner from '../components/landing/CtaBanner'
import { scrollToSection } from '../lib/scroll'

export default function LandingPage() {
  const { hash } = useLocation()

  // Support links like /#how-it-works from the footer.
  useEffect(() => {
    if (!hash) return undefined
    const t = setTimeout(() => scrollToSection(hash.slice(1)), 80)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <Features />
      <UseCases />
      <CtaBanner />
    </>
  )
}
