'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

export type Mode = 'engineering' | 'creative'

interface ModeContextType {
  mode: Mode
  setMode: (mode: Mode) => void
  isEngineering: boolean
}

const ModeContext = createContext<ModeContextType>({
  mode: 'engineering',
  setMode: () => {},
  isEngineering: true,
})

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('engineering')

  return (
    <ModeContext.Provider value={{ mode, setMode, isEngineering: mode === 'engineering' }}>
      {children}
    </ModeContext.Provider>
  )
}

export function useMode() {
  return useContext(ModeContext)
}
