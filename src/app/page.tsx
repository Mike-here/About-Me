'use client'

import { useState, useEffect } from 'react'
import { useMode } from '@/lib/mode-context'
import BootSequence from '@/components/effects/BootSequence'
import CustomCursor from '@/components/effects/CustomCursor'
import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import BentoGrid from '@/components/sections/BentoGrid'
import LaboratorySection from '@/components/sections/LaboratorySection'
import AboutSection from '@/components/sections/AboutSection'
import StatsSection from '@/components/sections/StatsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/layout/Footer'

export default function Home() {
  const [booted, setBooted] = useState(false)
  const { mode } = useMode()

  // Suppress scroll during boot
  useEffect(() => {
    if (!booted) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [booted])

  return (
    // data-mode attribute is used for CSS-level mode styling
    <div data-mode={mode} className="relative min-h-screen">
      {/* Custom cursor — desktop only */}
      <CustomCursor />

      {/* Boot sequence overlay */}
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}

      {/* Main content — fades in after boot */}
      <div
        className={`transition-opacity duration-700 ${booted ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!booted}
      >
        {/* Ambient grid background */}
        <div className="fixed inset-0 grid-bg opacity-60 pointer-events-none" aria-hidden="true" />

        {/* Radial glow blobs — depth atmosphere */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-neon-cyan/[0.04] rounded-full blur-[120px]" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-neon-violet/[0.04] rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-neon-blue/[0.03] rounded-full blur-[80px]" />
        </div>

        <Navbar />

        <main id="main-content" className="relative z-10">
          <HeroSection />

          <section id="work" className="relative">
            <BentoGrid />
          </section>

          <section id="lab" className="relative">
            <LaboratorySection />
          </section>

          <section id="about" className="relative">
            <AboutSection />
          </section>

          <section id="stats" className="relative">
            <StatsSection />
          </section>

          <section id="contact" className="relative">
            <ContactSection />
          </section>
        </main>

        <Footer />
      </div>
    </div>
  )
}
