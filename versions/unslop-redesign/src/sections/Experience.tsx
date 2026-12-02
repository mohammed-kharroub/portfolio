import { experience } from '../data'
import { Section } from '../components/ui'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" intro="Five years of building real websites for real businesses.">
      <ol className="border-l border-line">
        {experience.map((e) => (
          <li key={e.company} className="relative grid gap-4 pb-16 pl-8 last:pb-0 md:grid-cols-[220px_1fr] md:gap-12">
            <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border border-fg-3 bg-ink-page" />
            <div>
              <div className="meta">{e.period}</div>
              <div className="mt-1 text-[14px] text-fg-3">{e.place}</div>
            </div>
            <div>
              <h3 className="text-[20px] font-medium leading-tight">
                {e.role} <span className="text-fg-3">· {e.company}</span>
              </h3>
              <ul className="mt-4 max-w-2xl space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-[1.6] text-fg-2">
                    <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-fg-3" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="meta mt-4">{e.stack}</div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
