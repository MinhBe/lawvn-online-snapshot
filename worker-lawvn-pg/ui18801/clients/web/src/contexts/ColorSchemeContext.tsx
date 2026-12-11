import React, { createContext, useContext, useState, useEffect } from 'react'
import { configApi } from '../services/api'
import { themeKey, saveTheme } from '../design/tokens'

type Scheme = 'light' | 'dark'

const COLOR_SCHEME_KEY = 'vigil.colorScheme'

function readSavedScheme(): Scheme | null {
  try {
    const saved = localStorage.getItem(themeKey) ?? localStorage.getItem(COLOR_SCHEME_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

interface ColorSchemeContextType {
  scheme: Scheme
  setScheme: (scheme: Scheme) => void
}

const ColorSchemeContext = createContext<ColorSchemeContextType | undefined>(undefined)

export const useColorScheme = () => {
  const context = useContext(ColorSchemeContext)
  if (!context) throw new Error('useColorScheme must be used within ColorSchemeProvider')
  return context
}

export const ColorSchemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [scheme, setSchemeState] = useState<Scheme>(() => readSavedScheme() ?? 'light')

  useEffect(() => {
    if (readSavedScheme()) return
    configApi.getTheme()
      .then(res => !readSavedScheme() && res.data.theme && setSchemeState(res.data.theme))
      .catch(() => {})
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme=scheme
    saveTheme(localStorage,scheme)
  }, [scheme])
  useEffect(() => {
    const sync=(e:StorageEvent)=>{if(e.key===themeKey&&(e.newValue==="light"||e.newValue==="dark"))setSchemeState(e.newValue)}
    window.addEventListener("storage",sync)
    return ()=>window.removeEventListener("storage",sync)
  }, [])
  const setScheme = (next: Scheme) => {
    setSchemeState(next)
    try {
      localStorage.setItem(COLOR_SCHEME_KEY, next)
      saveTheme(localStorage,next)
    } catch {
      /* private mode */
    }
  }

  return (
    <ColorSchemeContext.Provider value={{ scheme, setScheme }}>
      {children}
    </ColorSchemeContext.Provider>
  )
}
