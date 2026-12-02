import { facts, languages, profile, services } from '../data'
import { Section } from '../components/ui'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-16">
        <div>
          <img
            src="./profile.jpg"
            alt={`Portrait of ${profile.name}`}
            loading="lazy"
            className="aspect-[4/5] w-full max-w-[320px] rounded-2xl border border-line object-cover"
          />
          <div className="mt-4 text-[15px] font-medium">{profile.name}</div>
          <div className="text-[14px] text-fg-3">{profile.location}</div>
        </div>

        <div>
          <p className="max-w-2xl text-[19px] leading-[1.6] text-fg">
            I'm a front-end and WordPress developer from Tangier. I build modern, responsive and fast websites and web apps with React, Next.js and
            Three.js, and advanced WordPress sites with Elementor and WooCommerce.
          </p>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.7] text-fg-2">
            I've freelanced since 2021, interned at MONEY GENOM in 2025, and graduated with a professional licence in web and mobile development with Mention
            Bien. I care about clean UI, real usability and what the business actually needs.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="card p-5">
                <dd className="text-[32px] font-medium tabular-nums leading-none">{f.value}</dd>
                <dt className="mt-2 text-[13px] text-fg-3">{f.label}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="border-t border-line pt-4">
                <div className="text-[15px] font-medium">{s.title}</div>
                <p className="mt-1 text-[14px] leading-[1.6] text-fg-2">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 text-[14px]">
            <span className="text-fg-3">Languages</span>
            {languages.map((l) => (
              <span key={l.name}>
                {l.name} <span className="text-fg-3">· {l.level}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
