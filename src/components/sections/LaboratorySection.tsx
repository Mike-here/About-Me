'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github, Play, ChevronRight, ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/data'
import { useMode } from '@/lib/mode-context'
import { cn, colorMap, type ColorKey } from '@/lib/utils'
import { useTilt } from '@/hooks/useTilt'

type Project = typeof projects[number]

export default function LaboratorySection() {
  const { isEngineering } = useMode()
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <div className="max-w-7xl mx-auto px-6 section">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-neon-cyan/70 uppercase tracking-widest mb-2">Projects</p>
        <h2 className="font-display text-3xl sm:text-4xl text-text-primary">
          {isEngineering ? '~/laboratory' : 'The Laboratory'}
        </h2>
        <p className="font-sans text-text-secondary mt-3 max-w-lg">
          A selection of things I've built — from research prototypes to production systems.
        </p>
      </motion.div>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onClick={() => setSelected(project)}
          />
        ))}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Project card ────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project
  index: number
  onClick: () => void
}) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(6)
  const colors = colorMap[project.color as ColorKey] ?? colorMap.cyan

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      onClick={onClick}
      className={cn(
        'glass border rounded-2xl p-7 cursor-pointer group',
        'transition-all duration-300 hover:bg-white/[0.06]',
        colors.border,
      )}
      style={{ willChange: 'transform' }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{project.emoji}</span>
          <div>
            <h3 className="font-display text-xl text-text-primary font-semibold">{project.title}</h3>
            <p className={cn('font-mono text-[11px] mt-0.5', colors.text)}>{project.category}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge status={project.status} />
          <div className={cn(
            'w-8 h-8 rounded-xl border flex items-center justify-center',
            'opacity-0 group-hover:opacity-100 transition-opacity',
            colors.border, colors.bg,
          )}>
            <ArrowUpRight size={14} className={colors.text} />
          </div>
        </div>
      </div>

      {/* Summary */}
      <p className="font-sans text-sm text-text-secondary leading-relaxed mb-5">
        {project.summary}
      </p>

      {/* Tech stack pills */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.techStack.slice(0, 5).map(tech => (
          <span
            key={tech}
            className="px-2 py-0.5 font-mono text-[10px] bg-white/[0.04] border border-white/[0.07] text-text-muted rounded-md"
          >
            {tech}
          </span>
        ))}
        {project.techStack.length > 5 && (
          <span className="px-2 py-0.5 font-mono text-[10px] text-text-muted">
            +{project.techStack.length - 5}
          </span>
        )}
      </div>

      {/* Bottom: links */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className={cn(
              'flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg border transition-all',
              colors.text, colors.border, colors.bg,
              'hover:opacity-80'
            )}
          >
            <Play size={11} />
            Demo
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg border border-white/[0.08] text-text-muted hover:text-text-primary hover:border-white/[0.15] transition-all"
          >
            <Github size={11} />
            Code
          </a>
        )}
        <button
          className="ml-auto font-mono text-xs text-text-muted hover:text-text-primary flex items-center gap-1 transition-colors group/btn"
          onClick={onClick}
        >
          Case study
          <ChevronRight size={11} className="group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </motion.article>
  )
}

// ── Project detail modal ────────────────────────────────────────
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const colors = colorMap[project.color as ColorKey] ?? colorMap.cyan

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="fixed inset-4 md:inset-10 lg:inset-16 z-50 overflow-y-auto rounded-2xl glass-elevated border border-white/[0.12] shadow-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-title-${project.id}`}
      >
        {/* Modal header */}
        <div className={cn(
          'sticky top-0 z-10 flex items-center justify-between px-8 py-5',
          'bg-bg-surface/90 backdrop-blur-xl border-b border-white/[0.07]',
        )}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{project.emoji}</span>
            <div>
              <h2
                id={`modal-title-${project.id}`}
                className="font-display text-xl text-text-primary font-semibold"
              >
                {project.title}
              </h2>
              <p className={cn('font-mono text-[11px]', colors.text)}>{project.category}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-white/[0.08] text-text-muted hover:text-text-primary hover:border-white/[0.15] transition-all"
            aria-label="Close project detail"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal body */}
        <div className="p-8 grid lg:grid-cols-[1fr_320px] gap-10">
          {/* Left column */}
          <div className="space-y-8">
            {/* Demo video / GIF area */}
            {/* 
              To add a video: uncomment the iframe below and set project.videoUrl in data.ts
              To add a GIF: uncomment the img tag and set project.gifUrl in data.ts 
            */}
            <div className={cn(
              'aspect-video rounded-xl border flex items-center justify-center',
              'bg-gradient-to-br from-bg-elevated to-bg-surface',
              colors.border,
            )}>
              {/* {project.videoUrl ? (
                <iframe
                  src={project.videoUrl}
                  className="w-full h-full rounded-xl"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title={`${project.title} demo`}
                />
              ) : project.gifUrl ? (
                <img src={project.gifUrl} alt={`${project.title} demo`} className="w-full h-full object-cover rounded-xl" />
              ) : ( */}
              <div className="text-center">
                <span className="text-5xl mb-3 block">{project.emoji}</span>
                <p className="font-mono text-xs text-text-muted">
                  {/* Replace with your demo video URL in data.ts */}
                  Demo video / GIF goes here
                </p>
              </div>
              {/* )} */}
            </div>

            {/* Problem & Solution */}
            <ModalSection title="The Problem">
              <p className="font-sans text-sm text-text-secondary leading-relaxed">{project.problem}</p>
            </ModalSection>

            <ModalSection title="The Solution">
              <p className="font-sans text-sm text-text-secondary leading-relaxed">{project.solution}</p>
            </ModalSection>

            {/* Key features */}
            <ModalSection title="Key Features">
              <ul className="space-y-2">
                {project.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className={cn('font-mono text-xs mt-0.5', colors.text)}>→</span>
                    <span className="font-sans text-sm text-text-secondary">{f}</span>
                  </li>
                ))}
              </ul>
            </ModalSection>

            {/* Impact */}
            <ModalSection title="Impact / Outcome">
              <div className={cn('p-4 rounded-xl border', colors.border, colors.bg)}>
                <p className={cn('font-mono text-sm font-semibold', colors.text)}>{project.impact}</p>
              </div>
            </ModalSection>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Status */}
            <div>
              <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-2">Status</p>
              <StatusBadge status={project.status} large />
            </div>

            {/* Tech stack */}
            <div>
              <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-3">Tech Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map(tech => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 font-mono text-[11px] bg-white/[0.04] border border-white/[0.08] text-text-secondary rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="space-y-2.5 pt-4 border-t border-white/[0.07]">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'flex items-center justify-between px-4 py-3 rounded-xl border transition-all w-full',
                    colors.border, colors.bg,
                    'hover:opacity-80 group'
                  )}
                >
                  <span className={cn('font-mono text-sm font-semibold', colors.text)}>
                    Live Demo
                  </span>
                  <ExternalLink size={14} className={colors.text} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] transition-all w-full group"
                >
                  <span className="font-mono text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                    View Source
                  </span>
                  <Github size={14} className="text-text-muted group-hover:text-text-primary transition-colors" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  )
}

function ModalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-mono text-xs text-text-muted uppercase tracking-widest mb-3 flex items-center gap-2">
        <span className="w-3 h-px bg-neon-cyan/40" />
        {title}
      </h3>
      {children}
    </div>
  )
}

function StatusBadge({ status, large }: { status: string; large?: boolean }) {
  const cls = cn(
    'inline-flex items-center gap-1.5 font-mono rounded-lg border',
    large ? 'px-3 py-1.5 text-xs' : 'px-2 py-0.5 text-[10px]',
    status === 'Live'        && 'text-neon-green  border-neon-green/25  bg-neon-green/08',
    status === 'Beta'        && 'text-neon-amber  border-neon-amber/25  bg-neon-amber/08',
    status === 'Open Source' && 'text-neon-blue   border-neon-blue/25   bg-neon-blue/08',
    status === 'In Progress' && 'text-text-muted  border-white/[0.08]  bg-white/[0.04]',
  )
  return (
    <span className={cls}>
      {status === 'Live' && <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />}
      {status}
    </span>
  )
}
