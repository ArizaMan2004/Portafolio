'use client'
import { ArrowUpRight, Check, Clock } from 'lucide-react'
import { useLanguage } from '@/src/context/LanguageContext'
import { Reveal } from '../motion/Reveal'

// Productized offer for founders stuck with AI-built apps. Every CTA opens the same
// prefilled email (rescueUrl) so the first reply already has what the diagnosis needs.
export function AppRescueSection() {
  const { content: p } = useLanguage()
  const r = p.rescue
  return (
    <section id="rescue" className="section-wrap scroll-mt-24 py-24 sm:py-32">
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="section-label mb-5">{r.eyebrow}</p>
            <h2 className="section-title text-balance">{r.title}<br /><span className="texto-degradado">{r.accent}</span></h2>
            <p className="section-copy mt-6 max-w-2xl">{r.description}</p>
          </div>
          <div>
            <p className="mb-3 font-mono text-[.68rem] font-semibold tracking-[.16em] text-secondary-text uppercase">{r.problemsLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {r.problems.map(problem => <li key={problem} className="rounded-full border border-border bg-background/40 px-4 py-2 text-xs text-secondary-text">{problem}</li>)}
            </ul>
          </div>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-3 md:grid-cols-3">
        {r.plans.map((plan, i) => (
          <Reveal key={plan.id} delay={i * .06}>
            <article className={`relative flex h-full flex-col rounded-2xl p-7 ${plan.featured ? 'vidrio border-orange/40 bg-orange/[.04]' : 'vidrio-vivo'}`}>
              {plan.featured && <span className="fondo-degradado absolute -top-3 left-7 rounded-full px-3 py-1 text-[.65rem] tracking-wide uppercase">{r.featuredLabel}</span>}
              <h3 className="text-base font-semibold">{plan.name}</h3>
              <p className="mt-5 flex items-baseline gap-2"><span className="text-4xl font-semibold tracking-tight">{plan.price}</span><span className="text-xs text-secondary-text">USD</span></p>
              <p className="mt-2 inline-flex items-center gap-2 text-xs text-secondary-text"><Clock size={14} strokeWidth={1.75} className="text-orange" />{plan.timing}</p>
              <ul className="mt-7 flex flex-1 flex-col gap-3">
                {plan.items.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-secondary-text"><Check size={16} strokeWidth={2} className="mt-1 shrink-0 text-orange" />{item}</li>)}
              </ul>
              <a href={p.rescueUrl} className={`mt-8 inline-flex items-center justify-between gap-4 rounded-lg px-5 py-3.5 text-sm transition-opacity hover:opacity-90 ${plan.featured ? 'fondo-degradado' : 'border border-border font-semibold hover:border-orange/50'}`}>
                {plan.cta}<ArrowUpRight size={17} strokeWidth={1.75} />
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-8 flex flex-col gap-2 text-xs text-secondary-text sm:flex-row sm:items-center sm:justify-between">
          <p>{r.terms}</p>
          <p className="font-mono">{r.stackNote}</p>
        </div>
      </Reveal>
    </section>
  )
}
