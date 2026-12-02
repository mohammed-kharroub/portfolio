import { useEffect, useRef } from 'react'
import { sheets, type Sheet } from './sheets'

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Plays a pixelfx sprite sheet by stepping background-position. Shows frame `rest` while not playing. */
export function Sprite({ name, playing, scale = 2, rest = 0, className }: { name: keyof typeof sheets; playing: boolean; scale?: number; rest?: number; className?: string }) {
  const s: Sheet = sheets[name]
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const show = (f: number) => {
      const c = f % s.columns
      const r = Math.floor(f / s.columns)
      el.style.backgroundPosition = `-${c * s.w * scale}px -${r * s.h * scale}px`
    }
    if (!playing || reduceMotion()) {
      show(rest)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const f = Math.floor(((t - t0) / 1000) * s.fps)
      show(s.loop ? (rest + f) % s.frames : Math.min(f, s.frames - 1))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, s, scale, rest])

  const rows = Math.ceil(s.frames / s.columns)
  return (
    <div
      ref={ref}
      aria-hidden
      className={`pixelated ${className ?? ''}`}
      style={{
        width: s.w * scale,
        height: s.h * scale,
        backgroundImage: `url(${s.src})`,
        backgroundSize: `${s.columns * s.w * scale}px ${rows * s.h * scale}px`,
        backgroundRepeat: 'no-repeat',
      }}
    />
  )
}

/**
 * Signature: a small amber pixel burst where a primary action is clicked.
 * Any element with data-burst triggers it. One-shot, removed when done.
 */
export function installPixelBurst() {
  const s = sheets['collect-burst']
  const scale = 2
  const onClick = (e: MouseEvent) => {
    const target = (e.target as HTMLElement).closest('[data-burst]')
    if (!target || reduceMotion()) return
    const el = document.createElement('div')
    el.className = 'pixelated'
    el.setAttribute('aria-hidden', 'true')
    Object.assign(el.style, {
      position: 'fixed',
      left: `${e.clientX - (s.w * scale) / 2}px`,
      top: `${e.clientY - (s.h * scale) / 2}px`,
      width: `${s.w * scale}px`,
      height: `${s.h * scale}px`,
      backgroundImage: `url(${s.src})`,
      backgroundSize: `${s.columns * s.w * scale}px auto`,
      backgroundRepeat: 'no-repeat',
      pointerEvents: 'none',
      zIndex: '100',
    })
    document.body.appendChild(el)
    const t0 = performance.now()
    const tick = (t: number) => {
      const f = Math.floor(((t - t0) / 1000) * s.fps)
      if (f >= s.frames) return el.remove()
      el.style.backgroundPosition = `-${(f % s.columns) * s.w * scale}px -${Math.floor(f / s.columns) * s.h * scale}px`
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}
