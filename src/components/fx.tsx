import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ReactNode, useEffect, useRef, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/\\[]{}#$%&*+=?'

/** Text that "decodes" from random glyphs when it scrolls into view (or when `trigger` flips). */
export function Scramble({ text, className, delay = 0, speed = 28, trigger }: { text: string; className?: string; delay?: number; speed?: number; trigger?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const go = trigger ?? inView
  const [out, setOut] = useState(() => text.replace(/[^\s]/g, ' '))
  useEffect(() => {
    if (!go) return
    let frame = 0
    let raf = 0
    const start = performance.now() + delay
    const tick = (now: number) => {
      if (now < start) { raf = requestAnimationFrame(tick); return }
      frame++
      const revealed = Math.floor(frame / (60 / speed) / 1.2)
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' ? ' ' : i < revealed ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (revealed < text.length) raf = requestAnimationFrame(tick)
      else setOut(text)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [go, text, delay, speed])
  return (
    <span ref={ref} className={className} aria-label={text}>
      {out}
    </span>
  )
}

/** Fade + rise into view. */
export function Reveal({ children, delay = 0, y = 40, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Element that is pulled towards the cursor. */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, display: 'inline-block' }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}

/** 3D tilt card with a moving holographic glare. */
export function Tilt({ children, className, max = 12 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 150, damping: 18 })
  const gx = useTransform(mx, (v) => `${v * 100}%`)
  const gy = useTransform(my, (v) => `${v * 100}%`)
  const glare = useTransform([gx, gy], ([a, b]) => `radial-gradient(circle at ${a} ${b}, rgba(255,255,255,0.18), transparent 45%)`)
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', transformPerspective: 1000 }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5) }}
    >
      {children}
      <motion.div className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]" style={{ background: glare }} />
    </motion.div>
  )
}

/** Counts up when visible. */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1600, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return (
    <span ref={ref}>
      {String(n).padStart(2, '0')}
      {suffix}
    </span>
  )
}

/** Section heading in HUD style: index, label, big scramble title. */
export function SectionHead({ index, label, title, sub }: { index: string; label: string; title: string; sub?: string }) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal>
        <div className="mb-4 flex items-center gap-4">
          <span className="font-mono text-sm text-gold-neon">{index}</span>
          <span className="h-px w-16 bg-gradient-to-r from-cyan-neon to-transparent" />
          <span className="hud-label">{label}</span>
        </div>
      </Reveal>
      <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-7xl">
        <Scramble text={title} className="text-grad" />
      </h2>
      {sub && (
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-2xl text-base text-[var(--muted)] md:text-lg">{sub}</p>
        </Reveal>
      )}
    </div>
  )
}

/** Simple-icons SVG tinted with any colour via CSS mask. */
export function TechIcon({ icon, color, size = 22 }: { icon: string; color: string; size?: number }) {
  const url = `./icons/${icon}.svg`
  return (
    <span
      aria-hidden
      style={{
        width: size,
        height: size,
        display: 'inline-block',
        backgroundColor: color,
        WebkitMask: `url(${url}) center / contain no-repeat`,
        mask: `url(${url}) center / contain no-repeat`,
      }}
    />
  )
}
