import { AnimatePresence, motion } from 'framer-motion'
import { forwardRef, useEffect, useMemo, useState } from 'react'
import { profile, projects, type Project } from '../data'
import { Reveal, SectionHead, Tilt } from '../components/fx'
import ProjectCover from '../components/ProjectCover'

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

/** Real screenshot of the project when we have one, otherwise the generated cover art. */
function Cover({ p }: { p: Project }) {
  if (!p.image) return <ProjectCover p={p} />
  return <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className="h-full w-full object-cover" />
}

function FeaturedCard({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1
  return (
    <Reveal>
      <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14`}>
        <div className={flip ? 'lg:order-2' : ''}>
          <Tilt className="glow-border relative overflow-hidden rounded-3xl" max={8}>
            <a href={p.repo} target="_blank" rel="noreferrer" className="block aspect-[16/10]">
              <Cover p={p} />
            </a>
            <span className="corner tl" />
            <span className="corner br" />
          </Tilt>
        </div>
        <div className={flip ? 'lg:order-1' : ''}>
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-gold-neon">Featured · 0{i + 1}</div>
          <h3 className="mt-3 font-display text-3xl font-black uppercase leading-tight text-white md:text-5xl">{p.title}</h3>
          <div className="mt-2 font-mono text-xs uppercase tracking-widest text-cyan-neon">{p.kind}</div>
          <div className="glass mt-6 rounded-2xl p-5 text-base leading-relaxed text-white/75">{p.description}</div>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-violet-neon/30 bg-violet-neon/10 px-3 py-1 font-mono text-[11px] text-violet-200">
                {s}
              </span>
            ))}
          </div>
          <a href={p.repo} target="_blank" rel="noreferrer" className="btn-ghost mt-7">
            View code <Arrow />
          </a>
        </div>
      </div>
    </Reveal>
  )
}

const SmallCard = forwardRef<HTMLDivElement, { p: Project }>(function SmallCard({ p }, ref) {
  return (
    <motion.div ref={ref} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }}>
      <Tilt className="glass glow-border group relative h-full overflow-hidden rounded-3xl" max={10}>
        <a href={p.repo} target="_blank" rel="noreferrer" className="flex h-full flex-col">
          <div className="aspect-[16/10] overflow-hidden">
            <div className="h-full w-full transition-transform duration-700 group-hover:scale-110">
              <Cover p={p} />
            </div>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-white">{p.title}</h3>
              <span className="mt-1 text-cyan-neon transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                <Arrow />
              </span>
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-gold-neon">{p.kind}</div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/70">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </a>
      </Tilt>
    </motion.div>
  )
})

type Repo = { name: string; language: string | null; updated_at: string; html_url: string; fork: boolean }

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178C6', JavaScript: '#F7DF1E', HTML: '#E34F26', CSS: '#663399', Python: '#3572A5', Other: '#8a97b8',
}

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
    repos.forEach((r) => {
      const l = r.language && LANG_COLORS[r.language] ? r.language : r.language ? 'Other' : null
      if (l) m[l] = (m[l] || 0) + 1
    })
    const total = Object.values(m).reduce((a, b) => a + b, 0)
    return Object.entries(m)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => ({ k, pct: (v / total) * 100 }))
  }, [repos])

  return (
    <Reveal>
      <div className="glass glow-border relative mt-24 overflow-hidden rounded-3xl p-6 md:p-10">
        <div className="grid-floor absolute inset-0 opacity-40" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="hud-label">Live feed // GitHub API</span>
            </div>
            <h3 className="mt-4 font-display text-3xl font-black uppercase text-white md:text-4xl">
              {repos ? repos.length : err ? '26' : '··'} <span className="text-grad">repositories</span>
            </h3>
            <p className="mt-3 text-[var(--muted)]">Public work, experiments and client builds, synced live from my GitHub.</p>
            {langs.length > 0 && (
              <>
                <div className="mt-6 flex h-2.5 overflow-hidden rounded-full">
                  {langs.map((l) => (
                    <motion.div
                      key={l.k}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2 }}
                      style={{ background: LANG_COLORS[l.k] }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  {langs.map((l) => (
                    <span key={l.k} className="flex items-center gap-1.5 font-mono text-[11px] text-white/70">
                      <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLORS[l.k] }} />
                      {l.k} {l.pct.toFixed(0)}%
                    </span>
                  ))}
                </div>
              </>
            )}
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-neon mt-8">
              Open GitHub <Arrow />
            </a>
          </div>
          <div className="font-mono text-xs">
            <div className="mb-3 text-white/40">$ git log --recent --author=mohammed-kharroub</div>
            <div className="space-y-1.5">
              {(repos ?? []).slice(0, 8).map((r, i) => (
                <motion.a
                  key={r.name}
                  href={r.html_url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center justify-between gap-3 rounded-lg border border-transparent px-3 py-2 transition-colors hover:border-cyan-neon/30 hover:bg-cyan-neon/5"
                >
                  <span className="truncate text-white/85">
                    <span className="text-cyan-neon">▸</span> {r.name}
                  </span>
                  <span className="flex shrink-0 items-center gap-3 text-white/40">
                    {r.language && <span style={{ color: LANG_COLORS[r.language] ?? '#8a97b8' }}>{r.language}</span>}
                    <span>{new Date(r.updated_at).toLocaleDateString('en-GB', { month: 'short', year: '2-digit' })}</span>
                  </span>
                </motion.a>
              ))}
              {!repos && !err && <div className="text-cyan-neon/70">fetching<span className="caret">_</span></div>}
              {err && <div className="text-white/50">Feed offline — visit GitHub for the full list.</div>}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  const filters = ['All', 'React', 'TypeScript', 'JavaScript', 'HTML']
  const [f, setF] = useState('All')
  const shown = rest.filter((p) => f === 'All' || p.stack.includes(f))

  return (
    <section id="projects" className="relative px-5 py-28 sm:px-8 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead index="05" label="Archive // Selected work" title="Projects" sub="From a full LMS platform and a desktop app to WebGL experiments and open-source plugins." />

        <div className="space-y-24 md:space-y-32">
          {featured.map((p, i) => (
            <FeaturedCard key={p.id} p={p} i={i} />
          ))}
        </div>

        <div className="mt-28">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
              <h3 className="font-display text-2xl font-black uppercase text-white md:text-3xl">
                More <span className="text-grad">builds</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {filters.map((x) => (
                  <button
                    key={x}
                    onClick={() => setF(x)}
                    className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors ${f === x ? 'text-void' : 'text-white/60 hover:text-white'}`}
                  >
                    {f === x && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-neon to-violet-neon" />}
                    <span className="relative">{x}</span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <SmallCard key={p.id} p={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <GitHubPanel />
      </div>
    </section>
  )
}
