import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function Projects() {
  return (
    <section id="projects" className="bg-muted py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <SectionHeading eyebrow="Selected work" title="Projects" />
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project.title}
             className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-md md:p-8"
            >
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">{project.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                   className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                {project.link ? (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                 className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-base font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {project.link.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">{`for ${project.title} (opens in a new tab)`}</span>
                </a>
                ) : project.note ? (
                  <p className="text-sm font-medium text-muted-foreground">{project.note}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
