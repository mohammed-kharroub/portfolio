import { ArrowRight, BookOpen, GraduationCap, LayoutDashboard, Users } from 'lucide-react'
import { profile } from '../data'

/* Weekly completed lessons, this term vs last term, for the E-Skills preview chart */
const THIS = [42, 55, 51, 68, 74, 71, 88, 96]
const LAST = [38, 41, 47, 45, 52, 58, 55, 61]

function linePath(data: number[], w: number, h: number, max: number) {
  const step = w / (data.length - 1)
  const pts = data.map((v, i) => [i * step, h - (v / max) * h])
  // smooth curve through points (Catmull-Rom → cubic Bézier)
  return pts
    .map(([x, y], i) => {
      if (i === 0) return `M${x.toFixed(1)} ${y.toFixed(1)}`
      const [x0, y0] = pts[i - 2] ?? pts[i - 1]
      const [x1, y1] = pts[i - 1]
      const [x3, y3] = pts[i + 1] ?? [x, y]
      const c1x = x1 + (x - x0) / 6
      const c1y = y1 + (y - y0) / 6
      const c2x = x - (x3 - x1) / 6
      const c2y = y - (y3 - y1) / 6
      return `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

/** A preview of E-Skills Academy, the LMS from the final-year project, built in code with plausible data. */
function EskillsPreview() {
  const W = 400
  const H = 140
  const max = 110
  const nav = [
    { icon: LayoutDashboard, label: 'Overview', on: true },
    { icon: BookOpen, label: 'Courses' },
    { icon: Users, label: 'Learners' },
    { icon: GraduationCap, label: 'Certificates' },
  ]
  const enrollments = [
    { name: 'Salma Bennani', course: 'WordPress for business', when: 'Today' },
    { name: 'Youssef Amrani', course: 'React fundamentals', when: 'Yesterday' },
    { name: 'Imane Rifi', course: 'Excel for managers', when: '2 days ago' },
  ]
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-ink-card shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
      {/* window bar */}
      <div className="flex h-10 items-center gap-2 border-b border-line px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
        <span className="ml-3 text-[12px] text-fg-3">E-Skills Academy · Admin</span>
      </div>
      <div className="flex">
        <aside className="hidden w-40 shrink-0 border-r border-line bg-ink-deep/60 p-3 sm:block">
          {nav.map((n) => (
            <div
              key={n.label}
              className={`mb-0.5 flex h-8 items-center gap-2 rounded-lg px-2 text-[13px] ${n.on ? 'bg-ink-raised text-fg' : 'text-fg-3'}`}
            >
              <n.icon size={16} strokeWidth={1.5} />
              {n.label}
            </div>
          ))}
        </aside>
        <div className="min-w-0 flex-1 p-5">
          <div className="flex items-baseline justify-between">
            <div className="text-[15px] font-medium">Spring term</div>
            <div className="meta">Week 8 of 12</div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { l: 'Learners', v: '248', d: '+19 vs last term' },
              { l: 'Courses', v: '18', d: '3 new' },
              { l: 'Completion', v: '72%', d: '+6 pts vs last term' },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-line bg-ink-raised/50 p-3">
                <div className="truncate text-[12px] text-fg-3">{s.l}</div>
                <div className="mt-1 text-[22px] font-medium tabular-nums leading-none">{s.v}</div>
                <div className="mt-1.5 hidden truncate text-[11px] text-ok md:block">{s.d}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-line p-4">
            <div className="flex items-center justify-between">
              <div className="text-[13px] text-fg-2">Lessons per week</div>
              <div className="flex gap-3 whitespace-nowrap text-[11px] text-fg-3">
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-3 rounded bg-amber" />
                  This term
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-3 rounded bg-fg-3" />
                  Last term
                </span>
              </div>
            </div>
            <svg viewBox={`0 -8 ${W} ${H + 28}`} className="mt-3 w-full" aria-label="Line chart of lessons completed per week">
              {[0, 0.5, 1].map((g) => (
                <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="rgba(238,240,245,0.06)" />
              ))}
              <path d={linePath(LAST, W, H, max)} fill="none" stroke="#7a8296" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d={`${linePath(THIS, W, H, max)} L${W} ${H} L0 ${H} Z`} fill="rgba(242,169,59,0.08)" />
              <path d={linePath(THIS, W, H, max)} fill="none" stroke="#f2a93b" strokeWidth="2" />
              <circle cx={W} cy={H - (96 / max) * H} r="4" fill="#f2a93b" />
              {THIS.map((_, i) => (
                <text key={i} x={(i * W) / (THIS.length - 1)} y={H + 18} fontSize="10" fill="#7a8296" textAnchor={i === 0 ? 'start' : i === THIS.length - 1 ? 'end' : 'middle'} fontFamily="JetBrains Mono">
                  W{i + 1}
                </text>
              ))}
            </svg>
          </div>

          <div className="mt-4 hidden md:block">
            <div className="mb-2 text-[13px] text-fg-2">Recent enrollments</div>
            {enrollments.map((e) => (
              <div key={e.name} className="flex h-9 items-center justify-between border-t border-line text-[13px]">
                <span className="truncate">{e.name}</span>
                <span className="hidden truncate px-3 text-fg-3 lg:block">{e.course}</span>
                <span className="meta shrink-0">{e.when}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-6 pb-16 pt-28 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pt-20">
      <div>
        <div className="enter flex items-center gap-2 text-[14px] text-fg-2">
          <span className="h-2 w-2 rounded-full bg-ok" />
          Available for work · {profile.location}
        </div>
        <h1 className="enter mt-6 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] [animation-delay:50ms] md:text-[60px]">
          Front-end and WordPress developer
        </h1>
        <p className="enter mt-6 max-w-[36rem] text-[18px] leading-[1.6] text-fg-2 [animation-delay:100ms] md:text-[19px]">
          I build responsive websites, WooCommerce stores and React interfaces for businesses and training centres. Freelancing since 2021.
        </p>
        <div className="enter mt-10 flex flex-wrap gap-3 [animation-delay:150ms]">
          <a href="#projects" data-burst className="btn-primary">
            See projects
            <ArrowRight size={16} strokeWidth={1.5} />
          </a>
          <a href="#contact" className="btn-secondary">
            Contact me
          </a>
        </div>
      </div>
      <div className="enter [animation-delay:200ms]">
        <EskillsPreview />
        <p className="meta mt-3">E-Skills Academy, my final-year project, admin dashboard</p>
      </div>
    </section>
  )
}
