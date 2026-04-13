'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { timeline, techStack, profile } from '@/lib/data'
import { useMode } from '@/lib/mode-context'
import { cn } from '@/lib/utils'

export default function AboutSection() {
  const { isEngineering } = useMode()
  const [activeIdx, setActiveIdx] = useState(0)

  const active = timeline[activeIdx]

  return (
    <div className="max-w-7xl mx-auto px-6 section">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-neon-cyan/70 uppercase tracking-widest mb-2">Background</p>
        <h2 className="font-display text-3xl sm:text-4xl text-text-primary">
          {isEngineering ? 'trace.history()' : 'The journey'}
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-[1fr_420px] gap-14 items-start">
        {/* ── Left: Timeline ───────────────────────────────── */}
        <div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-white/[0.07]" aria-hidden="true" />

            <ol className="space-y-2" role="list" aria-label="Career timeline">
              {timeline.map((item, i) => (
                <motion.li
                key={`${item.year}-${item.title}-${i}`}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <button
                    onClick={() => setActiveIdx(i)}
                    className={cn(
                      'w-full flex items-start gap-5 p-4 rounded-2xl transition-all duration-200 text-left group',
                      activeIdx === i
                        ? 'bg-white/[0.05] border border-neon-cyan/20'
                        : 'hover:bg-white/[0.02] border border-transparent'
                    )}
                    aria-pressed={activeIdx === i}
                  >
                    {/* Node */}
                    <div className="relative flex-shrink-0 mt-0.5">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all',
                          activeIdx === i
                            ? 'bg-neon-cyan/15 border border-neon-cyan/30'
                            : 'bg-white/[0.04] border border-white/[0.07] group-hover:border-white/[0.14]'
                        )}
                      >
                        {item.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={cn(
                            'font-mono text-[11px] font-bold uppercase tracking-widest',
                            activeIdx === i ? 'text-neon-cyan' : 'text-text-muted'
                          )}
                        >
                          {item.year}
                        </span>
                      </div>
                      <p
                        className={cn(
                          'font-display font-semibold transition-colors',
                          activeIdx === i ? 'text-text-primary' : 'text-text-secondary'
                        )}
                      >
                        {item.title}
                      </p>

                      {/* Expanded description */}
                      {activeIdx === i && (
  <div className="flex flex-wrap gap-1.5 mt-3">
    {item.tags.map(tag => (
      <span
        key={`${item.year}-${item.title}-${tag}`}
        className="px-2 py-0.5 font-mono text-[10px] bg-neon-cyan/08 border border-neon-cyan/15 text-neon-cyan rounded-md"
      >
        {tag}
      </span>
    ))}
  </div>
)}
                    </div>
                  </button>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        {/* ── Right: Skills + snapshot ─────────────────────── */}
        <div className="space-y-6">
          {/* Active entry highlight */}
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="glass border border-neon-cyan/15 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{active.icon}</span>
              <div>
                <p className="font-mono text-xs text-neon-cyan uppercase tracking-widest">{active.year}</p>
                <p className="font-display text-lg text-text-primary font-semibold">{active.title}</p>
              </div>
            </div>
            <p className="font-sans text-sm text-text-secondary leading-relaxed">{active.description}</p>
          </motion.div>

          {/* Full tech stack */}
          <div className="glass border border-white/[0.08] rounded-2xl p-6">
            <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-4">
              Full Stack
            </p>
            {(Object.entries(techStack) as [string, string[]][]).map(([category, items]) => (
              <div key={category} className="mb-4 last:mb-0">
                <p className="font-mono text-[10px] text-text-muted capitalize mb-2">
                  {category === 'aiml' ? 'AI / ML' : category}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {items.map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 font-mono text-[11px] bg-white/[0.04] border border-white/[0.07] text-text-secondary rounded-md hover:border-neon-cyan/20 hover:text-text-primary transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Personal note */}
          <div className="glass border border-white/[0.08] rounded-2xl p-6">
            <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-3">
              What drives me
            </p>
            <p className={cn(
              'text-text-secondary leading-relaxed',
              isEngineering ? 'font-mono text-sm' : 'font-sans text-base italic'
            )}>
              {/* Customize this paragraph with your own voice */}
              "I care about the craft of building — both the technical elegance and the human usefulness.
              The best systems I've seen are rigorous in their foundations but humble in their purpose."
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
