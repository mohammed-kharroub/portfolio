import { motion } from 'framer-motion'
import { capabilities, languages, profile, stats } from '../data'
import { Counter, Reveal, SectionHead, Tilt } from '../components/fx'

export default function About() {
  return (
    <section id="about" className="relative px-5 py-28 sm:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead index="01" label="Identity // About me" title="Who's behind the code" />

        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Hologram portrait */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="spin-slow absolute -inset-6 rounded-full border border-dashed border-cyan-neon/25" />
              <div className="spin-rev absolute -inset-12 rounded-full border border-violet-neon/15" />
              <Tilt className="glow-border relative rounded-[28px]" max={10}>
                <div className="holo-photo relative aspect-[4/5] overflow-hidden rounded-[28px] bg-deep">
                  <img src="./profile.jpg" alt="Portrait of Mohammed Kharroub" className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-cyan-neon/10" />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                    <div className="hud-label !text-gold-neon">ID // 0x4D4B</div>
                    <div className="font-display text-xl font-bold text-white">{profile.name}</div>
                    <div className="font-mono text-xs text-white/60">{profile.location}</div>
                  </div>
                </div>
                <span className="corner tl" />
                <span className="corner tr" />
                <span className="corner bl" />
                <span className="corner br" />
              </Tilt>
              {/* floating HUD tags */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="glass absolute -right-2 top-10 rounded-xl px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-cyan-neon sm:-right-10"
              >
                ◉ React · Three.js
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 6 }}
                className="glass absolute -left-2 bottom-24 rounded-xl px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-gold-neon sm:-left-10"
              >
                ◉ Design · Video
              </motion.div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-xl leading-relaxed text-white/90 md:text-2xl">
                <span className="text-grad font-semibold">Web developer &amp; digital designer</span> from Tangier, Morocco.
              </p>
              <p className="mt-5 text-base leading-relaxed text-[var(--muted)] md:text-lg">{profile.summary}</p>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted)] md:text-lg">
                I've interned at the startup <span className="text-white">MONEY GENOM</span>, created and taught a front-end workshop for beginners, and hold a
                French–Moroccan double degree in web &amp; mobile development. I'm now pursuing a{' '}
                <span className="text-gold-neon">Master's in Computer Systems Engineering</span> at ENSIT Tangier.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08}>
                  <div className="glass glow-border rounded-2xl p-4 text-center">
                    <div className="font-display text-3xl font-black text-white md:text-4xl">
                      <Counter to={s.value} suffix={s.suffix} />
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 space-y-5">
              {capabilities.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.08}>
                  <div>
                    <div className="mb-2 flex items-baseline justify-between gap-4">
                      <span className="font-semibold text-white">{c.title}</span>
                      <span className="font-mono text-xs text-cyan-neon">{c.pct}%</span>
                    </div>
                    <div className="relative h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${c.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-neon to-violet-neon"
                        style={{ boxShadow: '0 0 12px rgba(34,232,255,0.7)' }}
                      />
                    </div>
                    <p className="mt-2 text-sm text-[var(--muted)]">{c.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap gap-3">
                {languages.map((l) => (
                  <div key={l.name} className="glass flex items-center gap-3 rounded-full py-2 pl-2 pr-4">
                    <svg viewBox="0 0 36 36" className="h-8 w-8 -rotate-90">
                      <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                      <motion.circle
                        cx="18" cy="18" r="15" fill="none" stroke="url(#lg)" strokeWidth="3" strokeLinecap="round"
                        strokeDasharray="94.25"
                        initial={{ strokeDashoffset: '94.25' }}
                        whileInView={{ strokeDashoffset: String(94.25 * (1 - l.pct / 100)) }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4 }}
                      />
                      <defs>
                        <linearGradient id="lg"><stop offset="0" stopColor="#22e8ff" /><stop offset="1" stopColor="#a855ff" /></linearGradient>
                      </defs>
                    </svg>
                    <div className="leading-tight">
                      <div className="text-sm font-semibold text-white">{l.name}</div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">{l.level}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
