import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Map project color name to Tailwind + CSS values
export const colorMap = {
  cyan:   { border: 'border-neon-cyan/30',   glow: 'shadow-glow-cyan',   text: 'text-neon-cyan',   bg: 'bg-neon-cyan/10' },
  blue:   { border: 'border-neon-blue/30',   glow: 'shadow-glow-blue',   text: 'text-neon-blue',   bg: 'bg-neon-blue/10' },
  violet: { border: 'border-neon-violet/30', glow: 'shadow-glow-violet', text: 'text-neon-violet', bg: 'bg-neon-violet/10' },
  green:  { border: 'border-neon-green/30',  glow: 'shadow-glow-cyan',   text: 'text-neon-green',  bg: 'bg-neon-green/10' },
  amber:  { border: 'border-neon-amber/30',  glow: 'shadow-glow-cyan',   text: 'text-neon-amber',  bg: 'bg-neon-amber/10' },
} as const

export type ColorKey = keyof typeof colorMap
