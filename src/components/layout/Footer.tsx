'use client'

import { profile } from '@/lib/data'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.06] mt-8">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: name + built-with */}
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-text-primary">
            {profile.name}
            <span className="text-neon-cyan">.</span>
          </p>
          <p className="font-mono text-[11px] text-text-muted mt-1">
            Built with Next.js · Framer Motion · Tailwind CSS
          </p>
        </div>

        {/* Center: copyright */}
        <p className="font-mono text-[11px] text-text-muted order-last sm:order-none">
          © {year} — All rights reserved
        </p>

        {/* Right: social links */}
        <div className="flex items-center gap-4">
          {[
            { href: profile.github,               icon: Github,  label: 'GitHub'   },
            { href: profile.linkedin,              icon: Linkedin, label: 'LinkedIn' },
            { href: `mailto:${profile.email}`,     icon: Mail,    label: 'Email'    },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/[0.07] text-text-muted hover:text-neon-cyan hover:border-neon-cyan/25 transition-all"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
