'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ExternalLink, Circle } from 'lucide-react'
import { profile } from '@/lib/data'
import { useMode } from '@/lib/mode-context'
import { cn } from '@/lib/utils'

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { mode } = useMode()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText  = useTransform(scrollYProgress, [0, 1], [0, -60])
  const yPanel = useTransform(scrollYProgress, [0, 1], [0, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const scrollToWork = () => {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* Background: subtle radial */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-neon-cyan/[0.025] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_380px] gap-16 items-center">
        {/* ── Left: copy ─────────────────────────────────────── */}
        <motion.div style={{ y: yText, opacity }} className="space-y-8">
          {/* Available badge */}
          {profile.available && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-neon-green/10 border border-neon-green/25 rounded-full"
            >
              <Circle size={6} className="fill-neon-green text-neon-green animate-pulse" />
              <span className="font-mono text-[11px] text-neon-green uppercase tracking-widest">
                Available for opportunities
              </span>
            </motion.div>
          )}

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1
  id="hero-headline"
  className={cn(
    'font-display leading-[1.06] tracking-tight',
    mode === 'engineering'
      ? 'text-5xl sm:text-6xl xl:text-7xl'
      : 'text-5xl sm:text-6xl xl:text-[76px] italic'
  )}
>
  <span className="text-text-secondary font-light block mb-1 text-3xl sm:text-4xl xl:text-5xl not-italic">
    Turning AI research
  </span>
  <span className="text-gradient-cyan block">
    into scalable software
  </span>
  <span className="text-text-secondary font-light block">
    and real-world applications.
  </span>
</h1>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className={cn(
              'text-text-secondary leading-relaxed max-w-xl',
              mode === 'engineering' ? 'font-mono text-sm' : 'font-sans text-lg'
            )}
          >
            {profile.bio}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToWork}
              className="group flex items-center gap-2 px-6 py-3 bg-neon-cyan text-bg-base font-mono font-bold text-sm rounded-xl hover:bg-neon-cyan/90 active:scale-95 transition-all shadow-glow-cyan"
              aria-label="View projects"
            >
              View Projects
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={scrollToContact}
              className="flex items-center gap-2 px-6 py-3 glass border border-white/[0.10] font-mono text-sm text-text-secondary hover:text-text-primary hover:border-neon-cyan/30 active:scale-95 transition-all rounded-xl"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Tech stack strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-3 flex-wrap"
          >
            <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">Stack</span>
            {profile.currentStack.map(tech => (
              <span
                key={tech}
                className="px-2.5 py-1 font-mono text-[11px] text-text-muted bg-white/[0.04] border border-white/[0.07] rounded-lg hover:border-neon-cyan/20 hover:text-text-secondary transition-colors"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: System panel ────────────────────────────── */}
        <motion.div
          style={{ y: yPanel, opacity }}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="hidden lg:block"
        >
          <SystemPanel />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-neon-cyan/40 to-transparent" />
      </motion.div>
    </section>
  )
}

// ── System status panel ─────────────────────────────────────────
function SystemPanel() {
  const now = new Date()
  const timeStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })

  return (
    <div className="glass-elevated border border-white/[0.10] rounded-2xl overflow-hidden shadow-panel scan-overlay">
      {/* Panel header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="font-mono text-[11px] text-text-muted ml-2">system.status</span>
        </div>
        <span className="font-mono text-[11px] text-text-muted">{timeStr}</span>
      </div>

      {/* Panel body */}
      <div className="p-5 space-y-5">
        <PanelRow label="USER" value={profile.name} accent />
        <PanelRow label="ROLE" value={profile.title} />
        <PanelRow label="LOCATION" value={profile.location} />
        <PanelRow label="STATUS" value={profile.status} highlight />

        <div className="border-t border-white/[0.06] pt-4">
          <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-2">
            Current Focus
          </p>
          <p className="font-sans text-sm text-text-primary leading-snug">
            {profile.currentFocus}
          </p>
        </div>

        {/* Uptime / fake metric */}
        <div className="border-t border-white/[0.06] pt-4 grid grid-cols-2 gap-4">
        <Metric label="Focus" value="AI Systems" green />
        <Metric label="Stage" value="Building" />
        </div>
      </div>
    </div>
  )
}

function PanelRow({ label, value, accent, highlight }: { label: string; value: string; accent?: boolean; highlight?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest w-20 shrink-0 pt-0.5">
        {label}
      </span>
      <span
        className={cn(
          'font-mono text-sm',
          accent    ? 'text-neon-cyan' :
          highlight ? 'text-neon-green' :
          'text-text-secondary'
        )}
      >
        {value}
      </span>
    </div>
  )
}

function Metric({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div>
      <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-1">{label}</p>
      <p className={cn('font-mono text-sm font-bold', green ? 'text-neon-green' : 'text-text-secondary')}>
        {green && <span className="inline-block w-1.5 h-1.5 rounded-full bg-neon-green mr-1.5 animate-pulse" />}
        {value}
      </p>
    </div>
  )
}
