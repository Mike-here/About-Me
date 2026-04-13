'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ExternalLink,
  ChevronRight,
  ArrowRight,
} from 'lucide-react'
import { profile, projects, techStack, stats, writing } from '@/lib/data'
import { useMode } from '@/lib/mode-context'
import { cn } from '@/lib/utils'
import { useTilt } from '@/hooks/useTilt'

// ── Card wrapper with tilt + hover glow ────────────────────────
function BentoCard({
  children,
  className,
  glowColor = 'cyan',
  onClick,
  tiltStrength = 8,
}: {
  children: React.ReactNode
  className?: string
  glowColor?: 'cyan' | 'violet' | 'blue' | 'green'
  onClick?: () => void
  tiltStrength?: number
}) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(tiltStrength)

  const glowClass = {
    cyan: 'hover:border-neon-cyan/20 hover:shadow-glow-sm',
    violet: 'hover:border-neon-violet/20 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]',
    blue: 'hover:border-neon-blue/20 hover:shadow-glow-blue',
    green: 'hover:border-neon-green/20 hover:shadow-[0_0_20px_rgba(0,255,135,0.10)]',
  }[glowColor]

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
      className={cn(
        'glass border border-white/[0.07] rounded-2xl overflow-hidden',
        'transition-all duration-300 ease-smooth',
        glowClass,
        onClick && 'cursor-pointer',
        className
      )}
      style={{ willChange: 'transform' }}
    >
      {children}
    </motion.div>
  )
}

// ── Section label ───────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] text-text-muted uppercase tracking-[0.15em] mb-4 flex items-center gap-2">
      <span className="w-3 h-px bg-neon-cyan/40" />
      {children}
    </p>
  )
}

export default function BentoGrid() {
  const { isEngineering } = useMode()
  const [expandedWriting, setExpandedWriting] = useState(false)

  const scrollToLab = () => document.querySelector('#lab')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToAbout = () => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="max-w-7xl mx-auto px-6 section">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <p className="font-mono text-xs text-neon-cyan/70 uppercase tracking-widest mb-2">Overview</p>
        <h2 className="font-display text-3xl sm:text-4xl text-text-primary">
          {isEngineering ? 'System.overview' : 'What I Build'}
        </h2>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">
        {/* ── About Me — tall ──────────────────────────────── */}
        <BentoCard className="lg:col-span-2 lg:row-span-2 p-7" glowColor="cyan" onClick={scrollToAbout}>
          <SectionLabel>About</SectionLabel>
          <div className="flex flex-col h-full gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-blue/10 border border-neon-cyan/20 flex items-center justify-center text-2xl">
              👤
            </div>

            <div>
              <h3 className="font-display text-2xl text-text-primary mb-2">{profile.name}</h3>
              <p
                className={cn(
                  'text-text-secondary leading-relaxed mb-4',
                  isEngineering ? 'font-mono text-sm' : 'font-sans text-base'
                )}
              >
                {profile.bio}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
              {['AI Systems', 'Research', 'Machine Learning', 'Scalable Software'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 font-mono text-[11px] bg-neon-cyan/8 border border-neon-cyan/15 text-neon-cyan rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button className="flex items-center gap-1.5 font-mono text-xs text-neon-cyan hover:gap-3 transition-all mt-2 group">
              Full story{' '}
              <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </BentoCard>

        {/* ── Featured Projects ──────────────────────────── */}
        <BentoCard className="lg:col-span-2 p-7" glowColor="violet" onClick={scrollToLab}>
          <SectionLabel>Featured Projects</SectionLabel>
          <div className="space-y-3">
            {projects
              .filter((p) => p.featured)
              .slice(0, 3)
              .map((p) => (
                <div key={p.id} className="flex items-center gap-3 group">
                  <span className="text-xl">{p.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-sm text-text-primary truncate">{p.title}</p>
                    <p className="font-sans text-xs text-text-muted truncate">{p.category}</p>
                  </div>
                  <span
                    className={cn(
                      'px-2 py-0.5 font-mono text-[10px] rounded-md border shrink-0',
                      p.status === 'Completed' && 'text-neon-green border-neon-green/25 bg-neon-green/8',
                      p.status === 'In Use' && 'text-neon-cyan border-neon-cyan/25 bg-neon-cyan/8',
                      p.status === 'In Progress' && 'text-text-muted border-white/[0.08] bg-white/[0.04]'
                    )}
                  >
                    {p.status}
                  </span>
                </div>
              ))}
          </div>
          <button className="flex items-center gap-1.5 font-mono text-xs text-neon-violet hover:gap-3 transition-all mt-5 group">
            View Laboratory{' '}
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </BentoCard>

        {/* ── Tech Stack ────────────────────────────────── */}
        <BentoCard className="p-6" glowColor="blue">
          <SectionLabel>Core Stack</SectionLabel>
          <div className="flex flex-wrap gap-1.5">
            {[...techStack.languages.slice(0, 3), ...techStack.aiml.slice(0, 3)].map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 font-mono text-[11px] bg-white/[0.04] border border-white/[0.07] text-text-secondary rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="font-mono text-[10px] text-text-muted mt-3">
            +{Object.values(techStack).flat().length - 6} more tools
          </p>
        </BentoCard>

        {/* ── Currently Learning ───────────────────────── */}
        <BentoCard className="p-6" glowColor="green">
          <SectionLabel>Learning</SectionLabel>
          <div className="space-y-3">
            {stats.currentlyLearning.slice(0, 2).map((item) => (
              <div key={item.topic}>
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-[11px] text-text-secondary truncate">{item.topic}</span>
                  <span className="font-mono text-[11px] text-neon-green ml-2">{item.progress}%</span>
                </div>
                <div className="h-1 bg-white/[0.05] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-neon-green/60 to-neon-cyan/60 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* ── Impact Metrics ─────────────────────────────── */}
        <BentoCard className="sm:col-span-2 lg:col-span-2 p-6" glowColor="cyan">
          <SectionLabel>Impact Metrics</SectionLabel>

          <div className="grid grid-cols-2 gap-4 mb-5">
            {[
              { label: 'Records Processed', value: stats.recordsProcessed },
              { label: 'Students Mentored', value: stats.studentsMentored },
              { label: 'Latency Improvement', value: stats.latencyImproved },
              { label: 'Performance Gain', value: stats.systemPerformance },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-bold text-neon-cyan">{s.value}</p>
                <p className="font-mono text-[10px] text-text-muted uppercase">{s.label}</p>
              </div>
            ))}
          </div>

          <MiniContribGrid />
        </BentoCard>

        {/* ── Writing / Thinking ────────────────────────── */}
        <BentoCard className="sm:col-span-2 p-6" glowColor="violet">
          <SectionLabel>Thinking About</SectionLabel>
          <div className="space-y-3">
            {writing.slice(0, expandedWriting ? writing.length : 2).map((post) => (
              <a
                key={post.title}
                href={post.url}
                className="flex items-start gap-3 group hover:bg-white/[0.03] -mx-2 px-2 py-1.5 rounded-lg transition-colors"
              >
                <div className="w-1 h-1 rounded-full bg-neon-violet/60 mt-2 shrink-0 group-hover:bg-neon-violet transition-colors" />
                <div className="flex-1 min-w-0">
                  <p className="font-sans text-sm text-text-secondary group-hover:text-text-primary transition-colors leading-snug">
                    {post.title}
                  </p>
                  <p className="font-mono text-[10px] text-text-muted mt-0.5">
                    {post.date} · {post.readTime}
                  </p>
                </div>
                <ExternalLink
                  size={11}
                  className="text-text-muted group-hover:text-neon-violet transition-colors shrink-0 mt-0.5"
                />
              </a>
            ))}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setExpandedWriting((v) => !v)
            }}
            className="font-mono text-xs text-text-muted hover:text-neon-violet transition-colors mt-3"
          >
            {expandedWriting ? '↑ Less' : `+ ${writing.length - 2} more items`}
          </button>
        </BentoCard>

        {/* ── Contact CTA ──────────────────────────────── */}
        <BentoCard
          className="lg:col-span-2 p-7 relative overflow-hidden"
          glowColor="cyan"
          onClick={scrollToContact}
        >
          <div className="absolute right-0 top-0 w-48 h-48 bg-neon-cyan/[0.04] rounded-full blur-3xl pointer-events-none" />
          <SectionLabel>Say hello</SectionLabel>
          <h3 className={cn('font-display text-2xl text-text-primary mb-3', !isEngineering && 'italic')}>
            Open to opportunities.
          </h3>
          <p className="font-sans text-sm text-text-secondary mb-5 max-w-xs">
            Whether it’s an internship opportunity, a research idea, or a software project worth building, I’d love to connect.
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-neon-cyan">{profile.email}</span>
            <ArrowRight size={14} className="text-neon-cyan" />
          </div>
        </BentoCard>
      </div>
    </div>
  )
}

// Mini contribution-style grid
function MiniContribGrid() {
  const weeks = stats.weeklyActivity.slice(-16)

  return (
    <div aria-label="Activity chart" role="img">
      <div className="flex gap-0.5 overflow-hidden">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-0.5">
            {week.map((day, di) => (
              <div
                key={di}
                className={cn(
                  'w-2.5 h-2.5 rounded-sm',
                  day.count === 0
                    ? 'bg-white/[0.04]'
                    : day.count < 2
                    ? 'bg-neon-cyan/20'
                    : day.count < 4
                    ? 'bg-neon-cyan/40'
                    : day.count < 6
                    ? 'bg-neon-cyan/65'
                    : 'bg-neon-cyan/90'
                )}
                title={`${day.count} activity points`}
              />
            ))}
          </div>
        ))}
      </div>

      <p className="font-mono text-[10px] text-text-muted mt-3">
        Snapshot of recent learning and project activity
      </p>
    </div>
  )
}