import { certifications, education } from '../data'
import { Section } from '../components/ui'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-6 md:grid-cols-3">
        {education.map((e) => (
          <div key={e.title} className="card flex flex-col p-6">
            <div className="meta">{e.year}</div>
            <h3 className="mt-3 text-[17px] font-medium leading-snug">{e.title}</h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-fg-2">{e.school}</p>
            {e.note && <div className="mt-auto pt-4 text-[14px] text-amber">{e.note}</div>}
          </div>
        ))}
      </div>

      <h3 className="mb-4 mt-16 text-[20px] font-medium">Certifications</h3>
      <div className="card divide-y divide-line">
        {certifications.map((c) => (
          <div key={c.title} className="grid gap-1 px-5 py-4 sm:grid-cols-[1fr_180px_96px] sm:items-center sm:gap-6 md:px-6">
            <span className="text-[15px]">{c.title}</span>
            <span className="text-[14px] text-fg-3">{c.org}</span>
            <span className="meta tabular-nums sm:text-right">{c.date}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
