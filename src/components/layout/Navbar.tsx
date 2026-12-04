'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useLanguage } from '@/src/context/LanguageContext'
import { LanguageSwitch } from '../ui/LanguageSwitch'

export function Navbar() {
  const { content: p } = useLanguage()
  const [open, setOpen] = useState(false)
  const links = [{ href: '#work', label: p.nav.work }, { href: '#experience', label: p.nav.experience }, { href: '#stack', label: p.nav.stack }, { href: p.resumeUrl, label: p.nav.resume }]
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl"><div className="section-wrap flex h-20 items-center justify-between gap-3"><a href="#top" aria-label={p.nav.home} className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-lg border border-orange/40 font-mono text-xs font-bold text-orange">{p.initials}<span className="text-amber">.</span></span><span className="hidden text-sm font-bold tracking-tight sm:block">{p.name}<span className="text-orange">.</span></span></a><nav aria-label={p.nav.mainLabel} className="hidden items-center gap-7 lg:flex">{links.map(link => <a key={link.href} className="text-sm text-secondary-text transition-colors hover:text-foreground" href={link.href}>{link.label}</a>)}</nav><div className="flex items-center gap-3"><LanguageSwitch/><a href="#contact" className="hidden items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-orange/50 lg:flex">{p.nav.contact}<ArrowUpRight size={16} strokeWidth={1.75} className="text-orange" /></a><button type="button" onClick={() => setOpen(!open)} aria-label={open ? p.nav.close : p.nav.open} aria-expanded={open} aria-controls="mobile-menu" className="rounded-lg border border-border p-2.5 lg:hidden">{open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}</button></div></div><AnimatePresence>{open && <motion.nav id="mobile-menu" aria-label={p.nav.mobileLabel} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-border bg-background lg:hidden"><div className="section-wrap flex flex-col gap-5 py-6">{[...links, { href: '#contact', label: p.nav.contact }].map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-sm text-secondary-text">{link.label}</a>)}</div></motion.nav>}</AnimatePresence></header>
}
