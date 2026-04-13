'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Send, Github, Linkedin, Mail, ExternalLink, Terminal, CheckCircle } from 'lucide-react'
import { profile } from '@/lib/data'
import { useMode } from '@/lib/mode-context'
import { cn } from '@/lib/utils'

type FormState = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactSection() {
  const { isEngineering } = useMode()
  const [formState, setFormState] = useState<FormState>('idle')
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const formRef = useRef<HTMLFormElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('sending')

    /*
      FORM SUBMISSION — connect to your preferred service:
      
      Option A — Formspree (easiest):
        1. Sign up at formspree.io
        2. Replace YOUR_FORM_ID below
        const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(fields),
        })
        if (res.ok) setFormState('sent')
        else setFormState('error')

      Option B — Next.js Route Handler at src/app/api/contact/route.ts
        Use Resend, SendGrid, or Nodemailer to send emails server-side.
    */

    // Simulated delay — remove when wiring up real submission
    await new Promise(r => setTimeout(r, 1400))
    setFormState('sent')
  }

  const socials = [
    { label: 'GitHub',   href: profile.github,   icon: Github,   color: 'text-text-secondary hover:text-text-primary'  },
    { label: 'LinkedIn', href: profile.linkedin,  icon: Linkedin, color: 'text-neon-blue hover:text-neon-blue/80'       },
    { label: 'Email',    href: `mailto:${profile.email}`, icon: Mail, color: 'text-neon-cyan hover:text-neon-cyan/80'  },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 section">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-neon-cyan/70 uppercase tracking-widest mb-2">Contact</p>
        <h2 className="font-display text-3xl sm:text-4xl text-text-primary">
          {isEngineering ? 'send.request()' : "Let's build something"}
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
        {/* ── Terminal form ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-elevated border border-white/[0.10] rounded-2xl overflow-hidden shadow-panel"
        >
          {/* Terminal header bar */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <Terminal size={12} className="text-text-muted ml-2" />
              <span className="font-mono text-[11px] text-text-muted">system.request — new_connection</span>
            </div>
            <span className="font-mono text-[11px] text-neon-green flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              OPEN
            </span>
          </div>

          {/* Form */}
          <div className="p-7">
            {formState === 'sent' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 gap-4 text-center"
              >
                <CheckCircle size={40} className="text-neon-green" />
                <p className="font-display text-xl text-text-primary">Message received.</p>
                <p className="font-mono text-sm text-text-muted">I'll get back to you soon.</p>
                <button
                  onClick={() => { setFormState('idle'); setFields({ name: '', email: '', message: '' }) }}
                  className="mt-2 font-mono text-xs text-neon-cyan hover:underline"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Prefix line */}
                <p className="font-mono text-xs text-text-muted mb-2">
                  <span className="text-neon-cyan">$</span> compose --to={profile.email}
                </p>

                {/* Name */}
                <TerminalField
                  label="--name"
                  id="name"
                  name="name"
                  type="text"
                  value={fields.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  disabled={formState === 'sending'}
                />

                {/* Email */}
                <TerminalField
                  label="--email"
                  id="email"
                  name="email"
                  type="email"
                  value={fields.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  disabled={formState === 'sending'}
                />

                {/* Message */}
                <div>
                  <label htmlFor="message" className="font-mono text-xs text-neon-cyan/70 block mb-1.5">
                    --message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={fields.message}
                    onChange={handleChange}
                    placeholder="What's on your mind?"
                    required
                    disabled={formState === 'sending'}
                    className={cn(
                      'w-full bg-bg-base/60 border border-white/[0.08] rounded-xl px-4 py-3',
                      'font-mono text-sm text-text-primary placeholder:text-text-muted',
                      'focus:outline-none focus:border-neon-cyan/40 focus:bg-bg-base/80',
                      'resize-none transition-colors',
                      'disabled:opacity-50'
                    )}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={formState === 'sending'}
                  className={cn(
                    'w-full flex items-center justify-center gap-2.5',
                    'px-6 py-3.5 rounded-xl font-mono text-sm font-bold',
                    'transition-all active:scale-[0.99]',
                    formState === 'sending'
                      ? 'bg-neon-cyan/20 text-neon-cyan/60 border border-neon-cyan/20 cursor-not-allowed'
                      : 'bg-neon-cyan text-bg-base hover:bg-neon-cyan/90 shadow-glow-cyan'
                  )}
                >
                  {formState === 'sending' ? (
                    <>
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-neon-cyan/40 border-t-neon-cyan animate-spin" />
                      Transmitting...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>

                {formState === 'error' && (
                  <p className="font-mono text-xs text-red-400 text-center">
                    Transmission failed. Try emailing directly.
                  </p>
                )}
              </form>
            )}
          </div>
        </motion.div>

        {/* ── Right: info panel ────────────────────────────── */}
        <div className="space-y-6">
          {/* Direct contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass border border-white/[0.08] rounded-2xl p-6"
          >
            <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-5">
              Direct Links
            </p>
            <div className="space-y-3">
              {socials.map(s => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'flex items-center justify-between px-4 py-3 rounded-xl border border-white/[0.07]',
                      'hover:bg-white/[0.04] hover:border-white/[0.12] transition-all group'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={15} className={s.color + ' transition-colors'} />
                      <span className="font-mono text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                        {s.label}
                      </span>
                    </div>
                    <ExternalLink size={12} className="text-text-muted group-hover:text-text-secondary transition-colors" />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Availability note */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass border border-neon-green/15 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              <p className="font-mono text-xs text-neon-green uppercase tracking-widest">Status</p>
            </div>
            <p className="font-sans text-sm text-text-secondary leading-relaxed">
              {/* Customize this message */}
              Open to research collaborations, senior engineering roles, and interesting side projects.
              Response time: usually within 48h.
            </p>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="px-5 py-3 glass border border-white/[0.07] rounded-xl flex items-center gap-3"
          >
            <span className="font-mono text-xs text-text-muted">📍</span>
            <span className="font-mono text-xs text-text-muted">{profile.location}</span>
            <span className="font-mono text-xs text-text-muted ml-auto">UTC-7</span>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function TerminalField({
  label,
  id,
  name,
  type,
  value,
  onChange,
  placeholder,
  required,
  disabled,
}: {
  label: string
  id: string
  name: string
  type: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder: string
  required?: boolean
  disabled?: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className="font-mono text-xs text-neon-cyan/70 block mb-1.5">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={cn(
          'w-full bg-bg-base/60 border border-white/[0.08] rounded-xl px-4 py-3',
          'font-mono text-sm text-text-primary placeholder:text-text-muted',
          'focus:outline-none focus:border-neon-cyan/40 focus:bg-bg-base/80',
          'transition-colors disabled:opacity-50'
        )}
      />
    </div>
  )
}
