'use client'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { portfolio } from '@/src/data/portfolio'

type Language = 'en' | 'es'
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; content: (typeof portfolio)[Language] }
const LanguageContext = createContext<LanguageContextValue | null>(null)
const storageKey = 'portfolio-language'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')
  useEffect(() => {
    try { const saved = window.localStorage.getItem(storageKey); if (saved === 'en' || saved === 'es') setLanguageState(saved) } catch { /* Storage may be unavailable in private browsing. */ }
  }, [])
  useEffect(() => { document.documentElement.lang = language; document.title = portfolio[language].metadata.title }, [language])
  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try { window.localStorage.setItem(storageKey, next) } catch { /* The switch still works for this session. */ }
  }, [])
  return <LanguageContext.Provider value={{ language, setLanguage, content: portfolio[language] }}>{children}</LanguageContext.Provider>
}
export function useLanguage() { const context = useContext(LanguageContext); if (!context) throw new Error('useLanguage must be used within LanguageProvider'); return context }
