'use client'
import { AppWindow, Bot, Building2, Wrench } from 'lucide-react'
import { useLanguage } from '@/src/context/LanguageContext'
import type { ServiceIcon } from '@/src/data/portfolio'
import { Reveal } from '../motion/Reveal'

const icons: Record<ServiceIcon, typeof Building2> = { system: Building2, app: AppWindow, bot: Bot, wrench: Wrench }

// What gets built, then how a project runs: the two questions a client asks before writing.
export function ServicesSection() {
  const { content: p } = useLanguage()
  const s = p.services
  return (
    <section id="services" className="scroll-mt-24 border-y border-border bg-card/40 py-24 sm:py-32">
      <div className="section-wrap">
        <Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <div><p className="section-label mb-5">{s.eyebrow}</p><h2 className="section-title max-w-xl text-balance">{s.title}</h2></div>
            <p className="section-copy max-w-md self-end md:justify-self-end">{s.description}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {s.items.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <Reveal key={item.icon} delay={i * .06}>
                <article className="vidrio-vivo flex h-full flex-col rounded-xl p-7">
                  <div className="mb-8 flex size-11 items-center justify-center rounded-lg border border-orange/20 bg-orange/5 text-orange"><Icon size={20} strokeWidth={1.75} /></div>
                  <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-secondary-text">{item.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-5">
                    {item.points.map(point => <li key={point} className="rounded border border-border px-2 py-1 font-mono text-[10px] text-muted-text">{point}</li>)}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal>
          <p className="section-label mt-20 mb-6">{s.processLabel}</p>
          <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {s.process.map((step, i) => (
              <li key={step.title} className="bg-background p-7">
                <span className="font-mono text-xs text-orange">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-base font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-secondary-text">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
