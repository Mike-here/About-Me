'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMode } from '@/lib/mode-context'
import { profile } from '@/lib/data'
import { Code2, Palette, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Work',    href: '#work'    },
  { label: 'Lab',     href: '#lab'     },
  { label: 'About',   href: '#about'   },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { mode, setMode } = useMode()
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-bg-base/80 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo / name */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group"
          aria-label="Back to top"
        >
          <div className="w-7 h-7 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center group-hover:bg-neon-cyan/20 transition-colors">
            <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse-glow" />
          </div>
          <span className="font-display font-bold text-sm text-text-primary tracking-tight">
            {profile.name.split(' ')[0]}
            <span className="text-neon-cyan">.</span>
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors rounded-lg hover:bg-white/[0.04] tracking-wider uppercase"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right: mode toggle + resume */}
        <div className="hidden md:flex items-center gap-3">
          {/* Mode toggle */}
          <div className="flex items-center gap-1 p-1 bg-white/[0.04] border border-white/[0.08] rounded-xl">
            <button
              onClick={() => setMode('engineering')}
              aria-pressed={mode === 'engineering'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                mode === 'engineering'
                  ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/30'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              <Code2 size={12} />
              <span>Eng</span>
            </button>
            <button
              onClick={() => setMode('creative')}
              aria-pressed={mode === 'creative'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                mode === 'creative'
                  ? 'bg-neon-violet/15 text-neon-violet border border-neon-violet/30'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              <Palette size={12} />
              <span>Creative</span>
            </button>
          </div>

          {/* Resume link */}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-xs font-mono font-bold text-neon-cyan border border-neon-cyan/30 rounded-xl hover:bg-neon-cyan/10 transition-all tracking-wider uppercase"
          >
            Resume ↗
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-text-secondary hover:text-text-primary"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-bg-surface/95 backdrop-blur-xl border-b border-white/[0.08]"
          >
            <div className="max-w-7xl mx-auto px-6 pb-6 pt-2 space-y-1">
              {NAV_LINKS.map(link => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-left px-4 py-3 font-mono text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.04] rounded-xl transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/[0.06] flex gap-3">
                <button
                  onClick={() => setMode('engineering')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono border transition-all ${
                    mode === 'engineering'
                      ? 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/30'
                      : 'border-white/[0.08] text-text-muted'
                  }`}
                >
                  <Code2 size={12} /> Engineering
                </button>
                <button
                  onClick={() => setMode('creative')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono border transition-all ${
                    mode === 'creative'
                      ? 'bg-neon-violet/15 text-neon-violet border-neon-violet/30'
                      : 'border-white/[0.08] text-text-muted'
                  }`}
                >
                  <Palette size={12} /> Creative
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
