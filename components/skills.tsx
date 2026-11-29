import { skillGroups } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <SectionHeading eyebrow="What I work with" title="Skills" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.name} className="rounded-3xl border border-border bg-card p-7">
              <h3 className="text-xl font-semibold text-primary">{group.name}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-muted px-3.5 py-1.5 text-sm font-medium text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
