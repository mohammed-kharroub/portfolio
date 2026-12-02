import { FormEvent, useState } from 'react'
import { profile } from '../data'
import { Magnetic, Reveal, Scramble, SectionHead, TechIcon } from '../components/fx'
import { scrollToId } from '../lib/scroll'

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
)

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact — ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const field =
    'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-cyan-neon/60 focus:bg-cyan-neon/5 focus:shadow-[0_0_20px_rgba(34,232,255,0.15)]'

  return (
    <section id="contact" className="relative px-5 pb-16 pt-28 sm:px-8 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <SectionHead index="07" label="Uplink // Contact" title="Let's build the future" />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="text-lg leading-relaxed text-white/80 md:text-xl">
              Have a project, a WordPress store to launch, or an interface that needs to <span className="text-grad font-semibold">feel alive</span>?
              Open a channel — I usually reply within 24 hours.
            </p>
            <div className="mt-10 space-y-4">
              <a href={`mailto:${profile.email}`} className="glass glow-border group flex items-center gap-4 rounded-2xl p-4 transition-transform hover:translate-x-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-neon/10 text-cyan-neon">✉</span>
                <span className="min-w-0">
                  <span className="hud-label block !text-[9px]">Email</span>
                  <span className="block truncate text-white">{profile.email}</span>
                </span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="glass glow-border flex items-center gap-4 rounded-2xl p-4 transition-transform hover:translate-x-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A66C2]/15 text-[#4ea3ff]">
                  <LinkedInIcon />
                </span>
                <span>
                  <span className="hud-label block !text-[9px]">LinkedIn</span>
                  <span className="text-white">Mohammed Kharroub</span>
                </span>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="glass glow-border flex items-center gap-4 rounded-2xl p-4 transition-transform hover:translate-x-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <TechIcon icon="github" color="#ffffff" size={20} />
                </span>
                <span>
                  <span className="hud-label block !text-[9px]">GitHub</span>
                  <span className="text-white">@{profile.githubUser}</span>
                </span>
              </a>
              <div className="glass flex items-center gap-4 rounded-2xl p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-neon/10 text-gold-neon">⌖</span>
                <span>
                  <span className="hud-label block !text-[9px]">Base</span>
                  <span className="text-white">{profile.location}</span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="glass glow-border relative overflow-hidden rounded-3xl">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-white/40">~/uplink/new-message.sh</span>
              </div>
              <div className="space-y-5 p-6 md:p-8">
                <div className="font-mono text-xs text-cyan-neon/80">
                  $ <Scramble text="./send --to mohammed --priority high" />
                </div>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-white/50">&gt; name</span>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-white/50">&gt; email</span>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} placeholder="you@company.com" />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-white/50">&gt; message</span>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-none`} placeholder="Tell me about your project..." />
                </label>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-mono text-[11px] text-white/40">{sent ? '✓ Opening your mail app…' : 'Opens your email client'}</span>
                  <Magnetic>
                    <button type="submit" className="btn-neon">
                      Transmit <span aria-hidden>⟶</span>
                    </button>
                  </Magnetic>
                </div>
              </div>
            </form>
          </Reveal>
        </div>

        {/* giant footer word */}
        <div className="relative mt-32 overflow-hidden border-t border-white/10 pt-10">
          <div className="pointer-events-none select-none text-center font-display text-[18vw] font-black uppercase leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(34,232,255,0.25)] lg:text-[13rem]">
            KHARROUB
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-white/40 sm:flex-row">
            <span>© {new Date().getFullYear()} Mohammed Kharroub</span>
            <span>Built with React · Three.js · Framer Motion</span>
            <button onClick={() => scrollToId('top')} className="text-cyan-neon hover:text-white">
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
