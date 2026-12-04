'use client'
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useLanguage } from '@/src/context/LanguageContext'
export function CopyEmailButton() { const { content: p } = useLanguage(); const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle'); async function copy() { try { await navigator.clipboard.writeText(p.email); setStatus('copied') } catch { setStatus('error') } } return <button type="button" onClick={copy} className="vidrio-vivo flex items-center gap-2 rounded-lg px-5 py-4 text-sm font-semibold text-foreground" aria-live="polite">{status === 'copied' ? <Check size={15} strokeWidth={1.75}/> : <Copy size={15} strokeWidth={1.75}/>} {status === 'copied' ? p.contact.copied : status === 'error' ? p.contact.copyError : p.contact.copy}</button> }
