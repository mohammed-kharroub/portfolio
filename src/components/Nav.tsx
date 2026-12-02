import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../data'
import { scrollToId } from '../lib/scroll'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      obs.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      <motion.div className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-cyan-neon via-violet-neon to-gold-neon" style={{ scaleX: bar }} />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2 transition-all duration-500 sm:px-6 ${scrolled ? 'glass mx-3 sm:mx-6 lg:mx-auto' : ''}`}>
          <button onClick={() => go('top')} className="group flex items-center gap-3" aria-label="Back to top">
            <span className="relative flex h-9 w-9 items-center justify-center">
              <span className="spin-slow absolute inset-0 rounded-full border border-dashed border-cyan-neon/70" />
              <span className="font-display text-xs font-black text-cyan-neon">MK</span>
            </span>
            <span className="hidden font-mono text-xs tracking-[0.3em] text-white/80 sm:block">KHARROUB<span className="text-cyan-neon">.DEV</span></span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${active === l.id ? 'text-white' : 'text-white/55 hover:text-white'}`}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full border border-cyan-neon/40 bg-cyan-neon/10" style={{ boxShadow: '0 0 18px rgba(34,232,255,0.3)' }} />
                )}
                <span className="relative">{l.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={profile.cv} download className="btn-ghost hidden !px-4 !py-2 !text-[11px] sm:inline-flex">
              CV ↓
            </a>
            <button onClick={() => setOpen((o) => !o)} className="relative h-10 w-10 lg:hidden" aria-label="Menu">
              <span className={`absolute left-2 right-2 h-px bg-cyan-neon transition-all ${open ? 'top-1/2 rotate-45' : 'top-[14px]'}`} />
              <span className={`absolute left-2 right-2 top-1/2 h-px bg-cyan-neon transition-all ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-2 right-2 h-px bg-cyan-neon transition-all ${open ? 'top-1/2 -rotate-45' : 'top-[26px]'}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-void/95 px-8 backdrop-blur-xl lg:hidden"
          >
            <div className="grid-floor absolute inset-0 opacity-50" />
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                onClick={() => go(l.id)}
                className="relative flex items-baseline gap-4 py-3 text-left"
              >
                <span className="font-mono text-xs text-gold-neon">0{i + 1}</span>
                <span className="font-display text-3xl font-bold uppercase text-white">{l.label}</span>
              </motion.button>
            ))}
            <a href={profile.cv} download className="btn-neon relative mt-8 self-start">Download CV</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
