import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { experience } from '../data'
import { Reveal, SectionHead } from '../components/fx'

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })

  return (
    <section id="experience" className="relative px-5 py-28 sm:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHead index="04" label="Log // Work history" title="Experience" sub="Freelance projects, a startup internship, teaching — and a few detours that taught me teamwork." />

        <div ref={ref} className="relative">
          {/* track */}
          <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2" />
          <motion.div
            className="absolute left-4 top-0 w-px origin-top bg-gradient-to-b from-cyan-neon via-violet-neon to-gold-neon md:left-1/2"
            style={{ scaleY: h, height: '100%', boxShadow: '0 0 12px #22e8ff' }}
          />

          <div className="space-y-16 md:space-y-28">
            {experience.map((e, i) => {
              const right = i % 2 === 1
              return (
                <div key={e.company} className={`relative grid gap-6 pl-12 md:grid-cols-2 md:gap-16 md:pl-0`}>
                  {/* node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-30% 0px' }}
                    transition={{ type: 'spring', stiffness: 260, damping: 15 }}
                    className="absolute left-4 top-2 z-10 -translate-x-1/2 md:left-1/2"
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-cyan-neon/40" />
                      <span className="relative h-3 w-3 rounded-full bg-cyan-neon" style={{ boxShadow: '0 0 16px #22e8ff' }} />
                    </span>
                  </motion.div>

                  <div className={`${right ? 'md:order-2' : 'md:text-right'}`}>
                    <Reveal>
                      <div className="font-mono text-sm text-gold-neon">{e.period}</div>
                      <div className="mt-2 font-display text-3xl font-black uppercase text-white md:text-4xl">{e.company}</div>
                      <div className="mt-1 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">{e.place}</div>
                    </Reveal>
                  </div>

                  <div className={right ? 'md:order-1' : ''}>
                    <Reveal delay={0.1}>
                      <div className="glass glow-border relative rounded-3xl p-6 md:p-8">
                        <span className="corner tl" />
                        <span className="corner br" />
                        <h3 className="font-display text-lg font-bold text-cyan-neon">{e.role}</h3>
                        <ul className="mt-4 space-y-3">
                          {e.points.map((p) => (
                            <li key={p} className="flex gap-3 text-sm leading-relaxed text-white/75 md:text-base">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-violet-neon" />
                              {p}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {e.tags.map((t) => (
                            <span key={t} className="rounded-full border border-cyan-neon/30 bg-cyan-neon/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-neon">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
