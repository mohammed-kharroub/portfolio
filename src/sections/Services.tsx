import type { ReactNode } from 'react'
import { services, whatsappUrl } from '../data'
import { Reveal, SectionHead, Tilt } from '../components/fx'
import { WhatsAppIcon } from '../components/WhatsApp'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const ICONS: Record<(typeof services)[number]['id'], ReactNode> = {
  web: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" {...stroke}>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M3 8h18M9 12l-2 2 2 2M15 12l2 2-2 2" />
    </svg>
  ),
  design: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" {...stroke}>
      <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" />
      <circle cx="12" cy="11" r="1.4" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" {...stroke}>
      <rect x="3" y="5" width="14" height="14" rx="2" />
      <path d="M17 10l4-2.5v9L17 14M8.5 9.5v5l4-2.5z" />
    </svg>
  ),
  pc: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" {...stroke}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4M14.5 7.5a2.5 2.5 0 0 0-3.4 3.2L8 13.8l1.2 1.2 3.1-3.1a2.5 2.5 0 0 0 3.2-3.4l-1.4 1.4-1.2-.2-.2-1.2z" />
    </svg>
  ),
}

export default function Services() {
  return (
    <section id="services" className="relative px-5 py-28 sm:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          index="02"
          label="Offer // What I can do for you"
          title="Services"
          sub="From your website to your logo, your videos and even your computer: one person, one contact, in Tangier."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08} className="h-full">
              <Tilt className="glass glow-border group relative flex h-full flex-col overflow-hidden rounded-3xl p-7" max={8}>
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl" style={{ background: `${s.accent}33` }} />
                <div className="relative flex items-center justify-between">
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border"
                    style={{ color: s.accent, borderColor: `${s.accent}55`, background: `${s.accent}14`, boxShadow: `0 0 22px ${s.accent}33` }}
                  >
                    {ICONS[s.id]}
                  </span>
                  <span className="font-display text-4xl font-black text-white/10">0{i + 1}</span>
                </div>
                <h3 className="relative mt-6 font-display text-lg font-bold uppercase leading-snug text-white">{s.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-[var(--muted)]">{s.text}</p>
                <ul className="relative mt-5 space-y-2">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-sm text-white/80">
                      <span className="h-1.5 w-1.5 shrink-0 rotate-45" style={{ background: s.accent }} />
                      {it}
                    </li>
                  ))}
                </ul>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="glass glow-border mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center md:p-8">
            <div>
              <div className="hud-label">Quick quote</div>
              <p className="mt-2 text-lg text-white md:text-xl">Tell me what you need and I'll reply within 24 hours.</p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-mono text-sm uppercase tracking-widest text-[#04220f]"
              style={{ boxShadow: '0 0 22px rgba(37,211,102,0.4)' }}
            >
              <WhatsAppIcon />
              Ask on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
