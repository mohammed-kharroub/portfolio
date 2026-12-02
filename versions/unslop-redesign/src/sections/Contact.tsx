import { FormEvent, useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { profile } from '../data'
import { Logo, Section } from '../components/ui'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const input =
    'w-full rounded-[10px] border border-line bg-ink-raised/60 px-4 text-[15px] text-fg outline-none transition-colors duration-150 placeholder:text-fg-3 hover:border-fg/15 focus:border-amber/60'

  const channels = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: 'LinkedIn', value: profile.name, href: profile.linkedin },
    { icon: Github, label: 'GitHub', value: `@${profile.githubUser}`, href: profile.github },
    { icon: MapPin, label: 'Based in', value: profile.location },
  ]

  return (
    <>
      <Section id="contact" title="Have a project in mind" intro="A new website, a WooCommerce store or a React interface. Send me a few lines about it and I'll reply within 24 hours.">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <ul className="card divide-y divide-line self-start">
            {channels.map((c) => {
              const inner = (
                <>
                  <c.icon size={18} strokeWidth={1.5} className="shrink-0 text-fg-3" />
                  <span className="w-20 shrink-0 text-[14px] text-fg-3">{c.label}</span>
                  <span className="min-w-0 truncate text-[15px]">{c.value}</span>
                </>
              )
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex h-14 items-center gap-3 px-5 transition-colors duration-150 hover:bg-ink-raised/50">
                      {inner}
                    </a>
                  ) : (
                    <div className="flex h-14 items-center gap-3 px-5">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <form onSubmit={submit} className="card p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[14px] text-fg-2">Name</span>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`${input} h-11`} autoComplete="name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[14px] text-fg-2">Email</span>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`${input} h-11`} autoComplete="email" />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-[14px] text-fg-2">Message</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${input} resize-none py-3 leading-[1.6]`}
                placeholder="What are you building, and by when"
              />
            </label>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[13px] text-fg-3">{sent ? 'Opening your email app' : 'Opens your email app with the message filled in'}</span>
              <button type="submit" data-burst className="btn-primary">
                Send message
                <Send size={16} strokeWidth={1.5} />
              </button>
            </div>
          </form>
        </div>
      </Section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-[13px] text-fg-3 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <span className="flex items-center gap-3">
            <Logo size={12} className="text-fg-3" />© {new Date().getFullYear()} {profile.name}
          </span>
          <span>
            Pixel effects by{' '}
            <a href="https://github.com/patch-gg/pixelfx" target="_blank" rel="noreferrer" className="text-fg-2 hover:text-fg">
              pixelfx
            </a>
          </span>
          <a href="#top" className="text-fg-2 hover:text-fg">
            Back to top
          </a>
        </div>
      </footer>
    </>
  )
}
