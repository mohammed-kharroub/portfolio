import { skillGroups } from '../data'
import { Section, TechIcon } from '../components/ui'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="The tools I use every week, grouped by where they sit in a project.">
      <div className="card divide-y divide-line">
        {skillGroups.map((g) => (
          <div key={g.group} className="grid gap-4 p-5 md:grid-cols-[200px_1fr] md:items-center md:gap-8 md:px-6">
            <div className="text-[15px] font-medium">{g.group}</div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s.name} className="flex h-9 items-center gap-2 rounded-lg border border-line bg-ink-raised/60 px-3 text-[14px] text-fg-2">
                  <TechIcon icon={s.icon} />
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
