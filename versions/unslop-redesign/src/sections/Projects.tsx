import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { profile, projects, type Project } from '../data'
import { Section } from '../components/ui'
import { Sprite } from '../pixelfx/Sprite'
import { sheets } from '../pixelfx/sheets'

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/** Plays on hover with a mouse; on touch screens it plays while the card is on screen. */
function usePlaying<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (finePointer() || !ref.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.6 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return { ref, playing: hover || visible, bind: { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false), onFocus: () => setHover(true), onBlur: () => setHover(false) } }
}

function Cover({ p, height, playing }: { p: Project; height: number; playing: boolean }) {
  const s = sheets[p.sprite]
  const scale = Math.max(1, Math.min(5, Math.floor((height - 32) / s.h)))
  return (
    <div className="flex items-center justify-center overflow-hidden bg-ink-deep" style={{ height }}>
      <Sprite name={p.sprite} playing={playing} scale={scale} />
    </div>
  )
}

function Featured({ p, flip }: { p: Project; flip: boolean }) {
  const { ref, playing, bind } = usePlaying<HTMLAnchorElement>()
  return (
    <a
      ref={ref}
      href={p.repo}
      target="_blank"
      rel="noreferrer"
      {...bind}
      className="card group grid overflow-hidden transition-colors duration-150 ease-out hover:border-fg/15 md:grid-cols-2"
    >
      <div className={flip ? 'md:order-2' : ''}>
        <Cover p={p} height={320} playing={playing} />
      </div>
      <div className="flex flex-col justify-center p-6 md:p-10">
        <div className="text-[13px] text-fg-3">{p.kind}</div>
        <h3 className="mt-2 text-[28px] font-medium leading-tight tracking-[-0.02em]">{p.title}</h3>
        <p className="mt-4 text-[15px] leading-[1.6] text-fg-2">{p.description}</p>
        <div className="meta mt-6">{p.stack.join(' · ')}</div>
        <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] text-fg transition-colors duration-150 group-hover:text-amber">
          View code
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </span>
      </div>
    </a>
  )
}

function Small({ p }: { p: Project }) {
  const { ref, playing, bind } = usePlaying<HTMLAnchorElement>()
  return (
    <a
      ref={ref}
      href={p.repo}
      target="_blank"
      rel="noreferrer"
      {...bind}
      className="card group flex flex-col overflow-hidden transition-colors duration-150 ease-out hover:border-fg/15"
    >
      <Cover p={p} height={192} playing={playing} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[17px] font-medium leading-snug">{p.title}</h3>
          <ArrowUpRight size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-fg-3 transition-colors duration-150 group-hover:text-amber" />
        </div>
        <div className="mt-1 text-[13px] text-fg-3">{p.kind}</div>
        <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-fg-2">{p.description}</p>
        <div className="meta mt-4">{p.stack.join(' · ')}</div>
      </div>
    </a>
  )
}

type Repo = { name: string; language: string | null; updated_at: string; html_url: string; fork: boolean }

function GitHubPanel() {
  const [repos, setRepos] = useState<Repo[] | null>(null)
  const [err, setErr] = useState(false)
  useEffect(() => {
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=updated`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Repo[]) => setRepos(d.filter((r) => !r.fork)))
      .catch(() => setErr(true))
  }, [])

  const langs = useMemo(() => {
    if (!repos) return []
    const m: Record<string, number> = {}
    repos.forEach((r) => r.language && (m[r.language] = (m[r.language] || 0) + 1))
    const total = Object.values(m).reduce((a, b) => a + b, 0)
    return Object.entries(m)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => ({ k, n: v, pct: (v / total) * 100 }))
  }, [repos])

  // The top language leads in amber; the rest step down the neutral ramp
  const shade = (i: number) => (i === 0 ? '#f2a93b' : ['#a3a9b8', '#7a8296', '#5b6274', '#434958', '#323744'][Math.min(i - 1, 4)])
  const date = (s: string) => new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div className="card mt-16 grid gap-10 p-6 md:p-10 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <div className="flex items-center gap-2 text-[13px] text-fg-3">
          <Github size={16} strokeWidth={1.5} />
          Live from GitHub
        </div>
        <div className="mt-4 text-[32px] font-medium tabular-nums leading-none">
          {repos ? repos.length : err ? '26' : '–'} <span className="text-[17px] font-normal text-fg-2">public repositories</span>
        </div>
        {langs.length > 0 && (
          <>
            <div className="mt-8 flex h-2 gap-0.5 overflow-hidden rounded-full">
              {langs.map((l, i) => (
                <div key={l.k} style={{ width: `${l.pct}%`, background: shade(i) }} />
              ))}
            </div>
            <ul className="mt-4 space-y-1.5">
              {langs.map((l, i) => (
                <li key={l.k} className="flex items-center justify-between text-[13px]">
                  <span className="flex items-center gap-2 text-fg-2">
                    <span className="h-2 w-2 rounded-sm" style={{ background: shade(i) }} />
                    {l.k}
                  </span>
                  <span className="meta tabular-nums">{l.n} repos</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary mt-8">
          Open GitHub profile
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </a>
      </div>
      <div>
        <div className="mb-2 text-[13px] text-fg-3">Recently updated</div>
        {(repos ?? []).slice(0, 8).map((r) => (
          <a
            key={r.name}
            href={r.html_url}
            target="_blank"
            rel="noreferrer"
            className="-mx-2 flex h-10 items-center justify-between gap-4 rounded-lg border-t border-line px-2 text-[14px] transition-colors duration-150 hover:bg-ink-raised/60"
          >
            <span className="truncate font-mono text-[13px] text-fg">{r.name}</span>
            <span className="flex shrink-0 items-center gap-4 text-[12px] text-fg-3">
              {r.language && <span className="hidden sm:inline">{r.language}</span>}
              <span className="w-24 text-right tabular-nums">{date(r.updated_at)}</span>
            </span>
          </a>
        ))}
        {!repos && !err && <div className="text-[14px] text-fg-3">Loading</div>}
        {err && <div className="text-[14px] text-fg-3">GitHub isn't responding right now. The full list is on my profile.</div>}
      </div>
    </div>
  )
}

const FILTERS = ['All', 'React', 'TypeScript', 'JavaScript', 'Python']

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  const [f, setF] = useState('All')
  const shown = rest.filter((p) => f === 'All' || p.stack.includes(f))

  return (
    <Section id="projects" title="Projects" intro="A learning platform, an online store, WebGL work and open-source tools. Each card's pixel sprite plays when you hover it.">
      <div className="space-y-6">
        {featured.map((p, i) => (
          <Featured key={p.id} p={p} flip={i % 2 === 1} />
        ))}
      </div>

      <div className="mb-6 mt-20 flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-[20px] font-medium">More projects</h3>
        <div className="flex gap-1 rounded-[10px] border border-line bg-ink-card p-1" role="tablist" aria-label="Filter by technology">
          {FILTERS.map((x) => (
            <button
              key={x}
              role="tab"
              aria-selected={f === x}
              onClick={() => setF(x)}
              className={`h-8 rounded-md px-3 text-[13px] transition-colors duration-150 ease-out ${f === x ? 'bg-ink-raised text-fg' : 'text-fg-3 hover:text-fg'}`}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Small key={p.id} p={p} />
        ))}
      </div>

      <GitHubPanel />
    </Section>
  )
}
