'use client'

import { useEffect, useState, createContext, useContext } from 'react'
import { AuthProvider } from '@/hooks/useAuth'

// Lazy load i18n to prevent blocking issues
let i18nLoaded = false
const loadI18n = async () => {
  if (!i18nLoaded) {
    try {
      await import('@/lib/i18n')
      i18nLoaded = true
    } catch (error) {
      console.warn('Failed to load i18n:', error)
    }
  }
}

interface ProvidersProps {
  children: React.ReactNode
}

type Theme = 'light' | 'dark'
const ThemeContext = createContext<{theme: Theme, toggle: () => void}>({ theme: 'light', toggle: () => {} })

export function useTheme() { return useContext(ThemeContext) }

export function Providers({ children }: ProvidersProps) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    // Load i18n asynchronously
    loadI18n()
    
    // Initialize theme
    const stored = typeof window !== 'undefined' ? (localStorage.getItem('app:theme') as Theme | null) : null
    const next = stored || 'light'
    setTheme(next)
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next === 'dark')
    }
  }, [])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    if (typeof window !== 'undefined') localStorage.setItem('app:theme', next)
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next === 'dark')
    }
  }

  return (
    <AuthProvider>
      <ThemeContext.Provider value={{ theme, toggle }}>
        {children}
      </ThemeContext.Provider>
    </AuthProvider>
  )
}
