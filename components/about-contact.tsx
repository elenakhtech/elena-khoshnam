import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { GITHUB_URL, LINKEDIN_URL } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-muted py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <SectionHeading eyebrow="A little about me" title="About" />
        <div className="max-w-3xl space-y-5 text-xl leading-relaxed text-pretty text-muted-foreground md:text-2xl">
          <p>
            {"I'm a Computer Science student at the "}
            <span className="font-semibold text-foreground">University of Nevada, Las Vegas</span>
            {', focused on data engineering, software development, and AI-assisted tools.'}
          </p>
          <p>
            I enjoy turning real problems into simple tools, and explaining technical work in a way that
            makes sense to people who aren&apos;t technical.
          </p>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="rounded-3xl bg-primary px-7 py-14 text-center text-primary-foreground md:px-12 md:py-20">
          <h2 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">{"Let's connect"}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            Open to internships, collaborations, and conversations about data and software.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <LinkedinIcon className="size-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/70 px-7 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <GithubIcon className="size-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
