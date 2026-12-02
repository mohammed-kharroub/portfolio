import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../data'
import { Magnetic, Scramble } from '../components/fx'
import { scrollToId } from '../lib/scroll'
import { WhatsAppButton } from '../components/WhatsApp'

function Typer({ words, start }: { words: string[]; start: boolean }) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    if (!start) return
    const w = words[i % words.length]
    const t = setTimeout(
      () => {
        if (!del) {
          const n = w.slice(0, txt.length + 1)
          setTxt(n)
          if (n === w) setTimeout(() => setDel(true), 1600)
        } else {
          const n = w.slice(0, txt.length - 1)
          setTxt(n)
          if (!n) {
            setDel(false)
            setI((x) => x + 1)
          }
        }
      },
      del ? 35 : 70,
    )
    return () => clearTimeout(t)
  }, [txt, del, i, words, start])
  return (
    <span>
      {txt}
      <span className="caret text-cyan-neon">▌</span>
    </span>
  )
}

function Clock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Casablanca', hour12: false }))
    f()
    const id = setInterval(f, 1000)
    return () => clearInterval(id)
  }, [])
  return <>{t}</>
}

export default function Hero({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 220])
  const op = useTransform(scrollY, [0, 600], [1, 0])

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-24 pt-28 sm:px-8">
      {/* readability veil on the text side */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_65%,rgba(4,5,13,0.75),transparent_70%)]" />
      {/* HUD frame corners */}
      <div className="pointer-events-none absolute inset-4 hidden sm:block md:inset-8">
        <span className="corner tl !h-8 !w-8 opacity-60" />
        <span className="corner tr !h-8 !w-8 opacity-60" />
        <span className="corner bl !h-8 !w-8 opacity-60" />
        <span className="corner br !h-8 !w-8 opacity-60" />
      </div>

      <motion.div style={{ y, opacity: op }} className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-4 py-1.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald-300">Available for work · Tangier, MA</span>
        </motion.div>

        <div className="hud-label mb-3">
          <Scramble text="// HELLO, WORLD. I AM" trigger={ready} />
        </div>

        <h1 className="font-display font-black uppercase leading-[0.88] tracking-tight">
          <span className="glitch block text-[13vw] text-white sm:text-[11vw] lg:text-[8.5rem]" data-text={profile.first}>
            <Scramble text={profile.first} trigger={ready} delay={150} />
          </span>
          <span className="block text-[13vw] sm:text-[11vw] lg:text-[8.5rem]">
            <Scramble text={profile.last} trigger={ready} delay={400} className="text-grad" />
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-6 font-mono text-lg text-white/90 sm:text-2xl"
        >
          <span className="text-violet-neon">&gt;</span> <Typer words={profile.roles} start={ready} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-6 max-w-xl text-base text-[var(--muted)] sm:text-lg"
        >
          I build <span className="text-white">websites, online stores and web apps</span> — React, Next.js, WordPress &amp; WooCommerce — and design the
          brands, visuals and videos around them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Magnetic>
            <button onClick={() => scrollToId('projects')} className="btn-neon">
              View Projects <span aria-hidden>→</span>
            </button>
          </Magnetic>
          <Magnetic>
            <WhatsAppButton />
          </Magnetic>
          <Magnetic>
            <button onClick={() => scrollToId('contact')} className="btn-ghost">
              Let's Talk
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* bottom HUD strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-0 right-0 z-10 mx-auto flex max-w-7xl items-end justify-between px-5 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 sm:bottom-12 sm:px-8"
      >
        <div className="hidden sm:block">
          <div>LAT 35.7595° N</div>
          <div>LNG 5.8340° W</div>
        </div>
        <button onClick={() => scrollToId('about')} className="flex flex-col items-center gap-2 text-cyan-neon/80">
          <span>Scroll</span>
          <span className="relative h-10 w-5 rounded-full border border-cyan-neon/50">
            <motion.span
              className="absolute left-1/2 top-1.5 h-2 w-1 -translate-x-1/2 rounded-full bg-cyan-neon"
              animate={{ y: [0, 14, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            />
          </span>
        </button>
        <div className="hidden text-right sm:block">
          <div>Local time</div>
          <div className="text-cyan-neon">
            <Clock /> GMT+1
          </div>
        </div>
      </motion.div>
    </section>
  )
}
