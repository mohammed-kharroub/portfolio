import { useEffect, useRef } from 'react'

/** Glowing ring cursor + dot + canvas light trail. Only on fine pointers. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.body.classList.add('has-cursor')
    const c = canvas.current!
    const ctx = c.getContext('2d')!
    const resize = () => {
      c.width = window.innerWidth * devicePixelRatio
      c.height = window.innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const mouse = { x: innerWidth / 2, y: innerHeight / 2 }
    const pos = { x: mouse.x, y: mouse.y }
    const trail: { x: number; y: number }[] = Array.from({ length: 18 }, () => ({ ...mouse }))
    let hover = false
    let down = false

    const move = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      const t = e.target as HTMLElement
      hover = !!t.closest('a, button, [data-hover]')
    }
    const md = () => (down = true)
    const mu = () => (down = false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', md)
    window.addEventListener('mouseup', mu)

    let raf = 0
    const loop = () => {
      pos.x += (mouse.x - pos.x) * 0.18
      pos.y += (mouse.y - pos.y) * 0.18
      const s = (hover ? 2.2 : 1) * (down ? 0.75 : 1)
      if (ring.current) {
        ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${s})`
        ring.current.style.borderColor = hover ? 'rgba(255,198,92,0.9)' : 'rgba(34,232,255,0.8)'
      }
      if (dot.current) dot.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`

      trail.unshift({ x: mouse.x, y: mouse.y })
      trail.pop()
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      for (let i = 1; i < trail.length; i++) {
        const a = 1 - i / trail.length
        ctx.strokeStyle = `rgba(${Math.round(34 + (168 - 34) * (i / trail.length))}, ${Math.round(232 - 147 * (i / trail.length))}, 255, ${a * 0.6})`
        ctx.lineWidth = a * 4
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(trail[i - 1].x, trail[i - 1].y)
        ctx.lineTo(trail[i].x, trail[i].y)
        ctx.stroke()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      document.body.classList.remove('has-cursor')
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', md)
      window.removeEventListener('mouseup', mu)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block">
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" style={{ mixBlendMode: 'screen' }} />
      <div
        ref={ring}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border transition-[border-color] duration-200"
        style={{ boxShadow: '0 0 18px rgba(34,232,255,0.5), inset 0 0 12px rgba(34,232,255,0.3)' }}
      />
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white" style={{ boxShadow: '0 0 10px #22e8ff' }} />
    </div>
  )
}
