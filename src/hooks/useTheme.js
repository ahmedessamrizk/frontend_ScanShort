import { useState, useEffect } from 'react'

const THEME_KEY = 'scanshort_theme'

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    // read saved preference from localStorage on first render
    return localStorage.getItem(THEME_KEY) || 'light'
  })

  useEffect(() => {
    const root = document.documentElement // the <html> element

    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    // save preference
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return { theme, toggleTheme }
}