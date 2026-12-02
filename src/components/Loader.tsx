import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const LINES = [
  '> BOOTING MK.SYS v2026.11',
  '> LOADING NEURAL INTERFACE ............ OK',
  '> MOUNTING REACT // THREE.JS CORE ...... OK',
  '> SYNCING GITHUB :: mohammed-kharroub .. OK',
  '> CALIBRATING HOLOGRAPHIC DISPLAY ..... OK',
  '> LOCATION LOCK :: TANGIER, MA [35.77N 5.80W]',
  '> ACCESS GRANTED',
]

export default function Loader({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState<string[]>([])
  const [pct, setPct] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const total = reduce ? 300 : 2600
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - t0) / total, 1)
      setPct(Math.floor(p * 100))
      setLines(LINES.slice(0, Math.ceil(p * LINES.length)))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setShow(false), reduce ? 0 : 450)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-void"
          exit={{ clipPath: 'inset(50% 0 50% 0)', opacity: 0.6 }}
          initial={{ clipPath: 'inset(0% 0 0% 0)' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="grid-floor absolute inset-0 opacity-60" />
          <div className="relative w-[min(92vw,640px)] px-4">
            <div className="mb-8 flex items-center gap-4">
              <div className="relative h-14 w-14">
                <div className="spin-slow absolute inset-0 rounded-full border-2 border-dashed border-cyan-neon/60" />
                <div className="spin-rev absolute inset-2 rounded-full border border-violet-neon/70" />
                <div className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold text-cyan-neon">MK</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold tracking-[0.3em] text-white">SYSTEM BOOT</div>
                <div className="hud-label">mohammed kharroub // portfolio</div>
              </div>
            </div>
            <div className="min-h-[190px] font-mono text-[11px] leading-6 text-cyan-neon/90 sm:text-sm">
              {lines.map((l, i) => (
                <div key={i} className={i === LINES.length - 1 ? 'text-gold-neon' : ''}>
                  {l}
                  {i === lines.length - 1 && <span className="caret">_</span>}
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="relative h-1 flex-1 overflow-hidden rounded bg-white/10">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-neon via-violet-neon to-gold-neon"
                  style={{ width: `${pct}%`, boxShadow: '0 0 12px #22e8ff' }}
                />
              </div>
              <span className="w-12 text-right font-mono text-sm text-white">{pct}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
