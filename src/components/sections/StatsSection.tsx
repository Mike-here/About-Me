'use client'

import { motion } from 'framer-motion'
import { stats, profile } from '@/lib/data'
import { useMode } from '@/lib/mode-context'
import { cn } from '@/lib/utils'
import { Github, Star, GitCommit, BookOpen, FlaskConical } from 'lucide-react'

export default function StatsSection() {
  const { isEngineering } = useMode()

  return (
    <div className="max-w-7xl mx-auto px-6 section">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-neon-cyan/70 uppercase tracking-widest mb-2">Metrics</p>
        <h2 className="font-display text-3xl sm:text-4xl text-text-primary">
          {isEngineering ? 'system.metrics' : 'Impact Metrics'}
        </h2>
        {/*
          GITHUB API INTEGRATION NOTE:
          To fetch live stats, replace the mocked data in src/lib/data.ts with calls to:
            https://api.github.com/users/{username}          — total repos, followers
            https://api.github.com/users/{username}/events   — recent activity
          Create a Next.js Route Handler at src/app/api/github/route.ts to proxy requests
          (keeps your token server-side). Then fetch that route here with SWR or React Query.
        */}
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
  { icon: Star,      label: 'Records Processed', value: stats.recordsProcessed, color: 'cyan' },
  { icon: GitCommit, label: 'Students Mentored', value: stats.studentsMentored, color: 'blue' },
  { icon: Github,    label: 'Latency Improvement', value: stats.latencyImproved, color: 'violet' },
  { icon: BookOpen,  label: 'Performance Gain', value: stats.systemPerformance, color: 'green' },
].map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-5">
        {/* Contribution graph */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass border border-white/[0.08] rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <p className="font-mono text-xs text-text-muted uppercase tracking-widest">
              Activity Snapshot
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted hover:text-neon-cyan transition-colors"
            >
              <Github size={12} />
              View profile
            </a>
          </div>
          <ContributionGrid />
          <div className="flex items-center gap-2 mt-4 justify-end">
            <span className="font-mono text-[10px] text-text-muted">Less</span>
            {[0.08, 0.25, 0.45, 0.65, 0.9].map(o => (
              <div key={o} className="w-2.5 h-2.5 rounded-sm" style={{ background: `rgba(0,229,255,${o})` }} />
            ))}
            <span className="font-mono text-[10px] text-text-muted">More</span>
          </div>
        </motion.div>

        {/* Currently learning */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass border border-white/[0.08] rounded-2xl p-6"
        >
          <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-5">
            Currently Learning
          </p>
          <div className="space-y-5">
            {stats.currentlyLearning.map((item, i) => (
              <div key={item.topic}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-sans text-sm text-text-secondary">{item.topic}</span>
                  <span className="font-mono text-xs text-neon-cyan">{item.progress}%</span>
                </div>
                <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-neon-cyan/60 to-neon-blue/60"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Years building counter */}
          <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center gap-3">
            <FlaskConical size={16} className="text-neon-cyan/60" />
            <div>
              <p className="font-display text-2xl font-bold text-neon-cyan">
                {stats.yearsBuilding}
                <span className="text-text-muted font-light text-lg"> yrs</span>
              </p>
              <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">years building systems</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function StatCard({
  stat,
  index,
}: {
  stat: { icon: React.ElementType; label: string; value: string | number; color: string }
  index: number
}) {
  const Icon = stat.icon
  const colorClass = {
    cyan:   'text-neon-cyan   border-neon-cyan/20   bg-neon-cyan/08',
    blue:   'text-neon-blue   border-neon-blue/20   bg-neon-blue/08',
    violet: 'text-neon-violet border-neon-violet/20 bg-neon-violet/08',
    green:  'text-neon-green  border-neon-green/20  bg-neon-green/08',
  }[stat.color] ?? 'text-neon-cyan border-neon-cyan/20 bg-neon-cyan/08'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="glass border border-white/[0.08] rounded-2xl p-6 hover:bg-white/[0.05] transition-colors"
    >
      <div className={cn('w-9 h-9 rounded-xl border flex items-center justify-center mb-4', colorClass)}>
        <Icon size={16} />
      </div>
      <p className="font-display text-3xl font-bold text-text-primary mb-1">{stat.value}</p>
      <p className="font-mono text-[11px] text-text-muted uppercase tracking-wider">{stat.label}</p>
    </motion.div>
  )
}

function ContributionGrid() {
  const weeks = stats.weeklyActivity
  return (
    <div
      className="flex gap-[3px] overflow-x-auto pb-1"
      role="img"
      aria-label="GitHub contribution activity heatmap"
    >
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[3px]">
          {week.map((day, di) => (
            <div
              key={di}
              title={`${day.count} contributions — ${day.date}`}
              className="w-3 h-3 rounded-[2px] flex-shrink-0 transition-colors hover:ring-1 hover:ring-neon-cyan/40"
              style={{
                background:
                  day.count === 0 ? 'rgba(255,255,255,0.04)' :
                  day.count < 2   ? 'rgba(0,229,255,0.20)'   :
                  day.count < 4   ? 'rgba(0,229,255,0.40)'   :
                  day.count < 6   ? 'rgba(0,229,255,0.65)'   :
                                    'rgba(0,229,255,0.90)',
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
