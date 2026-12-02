import { useEffect, useRef, useState } from 'react'
import { skills, type Skill } from '../data'
import { Reveal, SectionHead, TechIcon } from '../components/fx'

const GROUPS: Skill['group'][] = ['Front-End', 'WordPress', 'Back-End', 'Design & Video', 'Mobile & More', 'Tools']

/** Interactive 3D sphere of tech icons (pure DOM + math, drag to spin). */
function TechSphere({ highlight }: { highlight: string | null }) {
  const wrap = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLDivElement | null)[]>([])
  const hl = useRef(highlight)
  hl.current = highlight

  useEffect(() => {
    const n = skills.length
    // Fibonacci sphere distribution
    const pts = skills.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = i * Math.PI * (3 - Math.sqrt(5))
      return [Math.cos(th) * r, y, Math.sin(th) * r]
    })
    let ax = 0.3
    let ay = 0
    let vx = 0.0016
    let vy = 0.004
    let dragging = false
    let lx = 0
    let ly = 0
    let raf = 0
    let visible = true

    const el = wrap.current!
    const down = (e: PointerEvent) => {
      dragging = true
      lx = e.clientX
      ly = e.clientY
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      vy = (e.clientX - lx) * 0.004
      vx = (e.clientY - ly) * -0.004
      lx = e.clientX
      ly = e.clientY
    }
    const up = () => (dragging = false)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)

    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      if (!dragging) {
        vx += (0.0016 - vx) * 0.02
        vy += (0.004 - vy) * 0.02
      }
      ax += vx
      ay += vy
      const R = el.clientWidth * 0.38
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay)
      pts.forEach(([x, y, z], i) => {
        // rotate Y then X
        const x1 = x * cy + z * sy
        const z1 = -x * sy + z * cy
        const y2 = y * cx - z1 * sx
        const z2 = y * sx + z1 * cx
        const scale = (z2 + 2) / 3
        const node = items.current[i]
        if (!node) return
        const dim = hl.current && skills[i].group !== hl.current
        node.style.transform = `translate3d(${x1 * R}px, ${y2 * R}px, 0) translate(-50%, -50%) scale(${scale})`
        node.style.opacity = String(dim ? 0.12 : 0.25 + ((z2 + 1) / 2) * 0.75)
        node.style.zIndex = String(Math.round(z2 * 100) + 100)
        node.style.filter = z2 < -0.3 ? 'blur(1.5px)' : 'none'
      })
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-[560px] cursor-grab touch-none select-none active:cursor-grabbing" data-hover>
      {/* orbit decorations */}
      <div className="absolute inset-[6%] rounded-full border border-cyan-neon/10" />
      <div className="spin-slow absolute inset-[12%] rounded-full border border-dashed border-violet-neon/20" />
      <div className="absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-neon/10 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="font-display text-2xl font-black text-white/90 sm:text-3xl">{skills.length}</div>
        <div className="hud-label !text-[9px]">tech modules</div>
      </div>
      {skills.map((s, i) => (
        <div key={s.name} ref={(r) => (items.current[i] = r)} className="absolute left-1/2 top-1/2 will-change-transform">
          <div className="group flex flex-col items-center gap-1.5">
            <div
              className="glass flex h-12 w-12 items-center justify-center rounded-2xl transition-transform group-hover:scale-125 sm:h-14 sm:w-14"
              style={{ boxShadow: `0 0 22px ${s.color}40` }}
            >
              <TechIcon icon={s.icon} color={s.color} size={26} />
            </div>
            <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-white/70 sm:text-[10px]">{s.name}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Skills() {
  const [hl, setHl] = useState<string | null>(null)
  const loop = [...skills, ...skills]
  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead index="03" label="Arsenal // Tech stack" title="Skills matrix" sub="Drag the sphere to spin it. Hover a category to isolate its modules." />
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <TechSphere highlight={hl} />
          </Reveal>
          <div className="space-y-4">
            {GROUPS.map((g, gi) => (
              <Reveal key={g} delay={gi * 0.07}>
                <div
                  onMouseEnter={() => setHl(g)}
                  onMouseLeave={() => setHl(null)}
                  onClick={() => setHl((h) => (h === g ? null : g))}
                  data-hover
                  className={`glass glow-border rounded-2xl p-5 transition-all duration-300 ${hl === g ? 'translate-x-2 bg-cyan-neon/5' : ''}`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-display text-sm font-bold uppercase tracking-widest text-white">{g}</span>
                    <span className="font-mono text-[10px] text-cyan-neon">0{gi + 1}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills
                      .filter((s) => s.group === g)
                      .map((s) => (
                        <span key={s.name} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/80">
                          <TechIcon icon={s.icon} color={s.color} size={13} />
                          {s.name}
                        </span>
                      ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* marquee band */}
      <div className="relative mt-24 -rotate-2 border-y border-cyan-neon/20 bg-gradient-to-r from-cyan-neon/10 via-violet-neon/10 to-gold-neon/10 py-4 backdrop-blur-sm">
        <div className="flex overflow-hidden">
          <div className="marquee flex shrink-0 items-center gap-10 pr-10">
            {loop.map((s, i) => (
              <span key={i} className="flex items-center gap-3 whitespace-nowrap font-display text-lg font-bold uppercase tracking-widest text-white/80">
                <TechIcon icon={s.icon} color={s.color} size={20} />
                {s.name}
                <span className="text-cyan-neon">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
