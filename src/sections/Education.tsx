import { motion } from 'framer-motion'
import { certifications, education } from '../data'
import { Reveal, SectionHead, Tilt } from '../components/fx'

export default function Education() {
  return (
    <section id="education" className="relative px-5 py-28 sm:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead index="05" label="Training // Credentials" title="Education" />

        <div className="grid gap-6 md:grid-cols-3">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1}>
              <Tilt className="glass glow-border relative h-full overflow-hidden rounded-3xl p-7" max={8}>
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-neon/20 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-black text-white/10">0{i + 1}</span>
                    <span className="rounded-full border border-gold-neon/40 px-3 py-1 font-mono text-[11px] text-gold-neon">{e.year}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-white">{e.title}</h3>
                  <p className="mt-3 text-sm text-[var(--muted)]">{e.school}</p>
                  {e.note && (
                    <div className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-cyan-neon">
                      <span className="h-1.5 w-1.5 rotate-45 bg-cyan-neon" />
                      {e.note}
                    </div>
                  )}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="mb-8 mt-24 font-display text-2xl font-black uppercase text-white md:text-3xl">
            Certi<span className="text-grad">fications</span>
          </h3>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {certifications.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, rotateX: -60, y: 40 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 800 }}
              className="glass group relative overflow-hidden rounded-2xl p-5"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-neon to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-neon/30 bg-cyan-neon/10">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-neon" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="9" r="6" />
                  <path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" />
                </svg>
              </div>
              <div className="font-semibold leading-snug text-white">{c.title}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">{c.org}</div>
              <div className="mt-1 font-mono text-[10px] text-gold-neon">{c.date}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
