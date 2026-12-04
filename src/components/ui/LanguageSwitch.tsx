'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '@/src/context/LanguageContext'

function Flag({ language }: { language: 'en' | 'es' }) {
  if (language === 'es') return <svg aria-hidden="true" viewBox="0 0 30 20" className="h-3.5 w-5 overflow-hidden rounded-[2px]"><rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/></svg>
  return <svg aria-hidden="true" viewBox="0 0 30 20" className="h-3.5 w-5 overflow-hidden rounded-[2px]"><rect width="30" height="20" fill="#fff"/>{Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * 20 / 13 * 2} width="30" height={20 / 13} fill="#b22234"/>)}<rect width="12" height="10.8" fill="#3c3b6e"/>{Array.from({ length: 9 }, (_, row) => Array.from({ length: row % 2 ? 5 : 6 }, (_, col) => <circle key={`${row}-${col}`} cx={(row % 2 ? 2 : 1) + col * 2} cy={.7 + row * 1.2} r=".28" fill="#fff"/>))}</svg>
}
export function LanguageSwitch() {
  const { language, setLanguage, content } = useLanguage()
  const reduce = useReducedMotion()
  return <div role="group" aria-label={content.nav.language} className="vidrio flex shrink-0 items-center rounded-full p-1">{(['en', 'es'] as const).map(value => <button key={value} type="button" onClick={() => setLanguage(value)} aria-label={value === 'en' ? 'English' : 'Español'} aria-pressed={language === value} className="relative flex items-center gap-1.5 rounded-full px-2.5 py-2 font-mono text-[10px] font-semibold text-secondary-text transition-colors hover:text-foreground">{language === value && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-foreground/10" transition={{ duration: reduce ? 0 : .25 }}/>}<span className="relative flex items-center gap-1.5"><Flag language={value}/><span>{value.toUpperCase()}</span></span></button>)}</div>
}
