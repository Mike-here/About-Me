'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export default function CustomCursor() {
  const cursorRef  = useRef<HTMLDivElement>(null)
  const dotRef     = useRef<HTMLDivElement>(null)
  const reduced    = useReducedMotion()

  useEffect(() => {
    // Only show custom cursor on non-touch desktop
    if (reduced || window.matchMedia('(hover: none)').matches) return

    let raf: number
    let x = 0, y = 0   // cursor (follower)
    let tx = 0, ty = 0  // target

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
      // Dot snaps instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`
      }
    }

    const animate = () => {
      x += (tx - x) * 0.12
      y += (ty - y) * 0.12
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(animate)
    }

    // Hover effects — scale up on interactive elements
    const onEnter = () => {
      cursorRef.current?.classList.add('scale-150', 'opacity-60')
      dotRef.current?.classList.add('scale-0')
    }
    const onLeave = () => {
      cursorRef.current?.classList.remove('scale-150', 'opacity-60')
      dotRef.current?.classList.remove('scale-0')
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    raf = requestAnimationFrame(animate)
    document.body.style.cursor = 'none'

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      document.body.style.cursor = ''
    }
  }, [reduced])

  if (reduced) return null

  return (
    <>
      {/* Outer ring — lags behind */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-9 h-9 rounded-full border border-neon-cyan/40 transition-all duration-150"
        aria-hidden="true"
      />
      {/* Inner dot — snaps */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-1.5 h-1.5 rounded-full bg-neon-cyan transition-transform duration-75"
        aria-hidden="true"
      />
    </>
  )
}
