'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '@/lib/data'

// Boot messages — customize these to match your stack / personality
const BOOT_LINES = [
  { text: 'Initializing runtime environment...', delay: 0,    status: 'ok'      },
  { text: 'Loading neural modules...           ', delay: 300,  status: 'ok'      },
  { text: 'Mounting filesystem: /projects      ', delay: 550,  status: 'ok'      },
  { text: 'Establishing secure connection...   ', delay: 780,  status: 'ok'      },
  { text: 'Loading tech stack: PyTorch Rust TS ', delay: 1000, status: 'ok'      },
  { text: 'Compiling UI components...          ', delay: 1200, status: 'ok'      },
  { text: 'Running integrity checks...         ', delay: 1450, status: 'warn'    },
  { text: '  > too many side projects          ', delay: 1550, status: 'warn'    },
  { text: 'Rendering portfolio interface...    ', delay: 1750, status: 'ok'      },
  { text: `Welcome, ${profile.name.split(' ')[0]}.                      `, delay: 2000, status: 'accent' },
]

const TOTAL_DURATION = 2600 // ms before auto-close

interface BootSequenceProps {
  onComplete: () => void
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleLines, setVisibleLines] = useState<number[]>([])
  const [exiting, setExiting] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Reveal lines one by one
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, i])
      }, line.delay)
    })

    // Progress bar
    const interval = setInterval(() => {
      setProgress(prev => Math.min(prev + 1.2, 100))
    }, TOTAL_DURATION / 100)

    // Start exit
    const exitTimer = setTimeout(() => {
      setExiting(true)
      clearInterval(interval)
      setProgress(100)
    }, TOTAL_DURATION)

    // Unmount after exit
    const unmountTimer = setTimeout(onComplete, TOTAL_DURATION + 700)

    return () => {
      clearInterval(interval)
      clearTimeout(exitTimer)
      clearTimeout(unmountTimer)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boot"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-base"
          role="status"
          aria-label="Loading portfolio"
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] h-[300px] bg-neon-cyan/[0.04] rounded-full blur-[80px]" />
          </div>

          <div className="relative w-full max-w-xl px-8">
            {/* Header */}
            <div className="mb-8 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-neon-cyan animate-pulse-glow" />
              <span className="font-mono text-xs text-text-secondary uppercase tracking-widest">
                System Init
              </span>
            </div>

            {/* Terminal lines */}
            <div className="space-y-1.5 mb-8 min-h-[220px]">
              {BOOT_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={visibleLines.includes(i) ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3 font-mono text-sm"
                >
                  {/* Status indicator */}
                  <span
                    className={
                      line.status === 'ok'
                        ? 'text-neon-green text-xs'
                        : line.status === 'warn'
                        ? 'text-neon-amber text-xs'
                        : 'text-neon-cyan text-xs'
                    }
                  >
                    {line.status === 'ok'
                      ? '✓'
                      : line.status === 'warn'
                      ? '⚠'
                      : '→'}
                  </span>

                  <span
                    className={
                      line.status === 'accent'
                        ? 'text-neon-cyan font-bold'
                        : line.status === 'warn'
                        ? 'text-neon-amber/70'
                        : 'text-text-secondary'
                    }
                  >
                    {line.text}
                  </span>

                  {/* Blinking cursor on last visible line */}
                  {i === Math.max(...visibleLines) && (
                    <span className="text-neon-cyan animate-cursor-blink">▋</span>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="relative h-px bg-white/10 overflow-hidden rounded-full">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-cyan to-neon-blue"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
              {/* Shimmer */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_1.5s_ease_infinite]" />
            </div>

            <div className="mt-2 flex justify-between">
              <span className="font-mono text-[10px] text-text-muted">SYS.BOOT</span>
              <span className="font-mono text-[10px] text-neon-cyan">{Math.floor(progress)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
