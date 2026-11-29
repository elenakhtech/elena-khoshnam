import { ArrowDown } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { GITHUB_URL } from '@/lib/portfolio-data'

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      <div className="absolute -left-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl md:size-[28rem]" />
      <div className="absolute -right-16 top-10 size-64 rounded-full bg-accent/35 blur-3xl md:right-10 md:size-96" />
      <div className="absolute -bottom-32 left-1/3 size-72 rounded-full bg-secondary blur-3xl md:size-[30rem]" />
      <div className="absolute bottom-0 right-1/4 hidden size-56 rounded-full bg-primary/15 blur-3xl md:block" />
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <HeroBackground />

      <div className="mx-auto max-w-5xl px-5 pb-20 pt-20 md:px-8 md:pb-32 md:pt-36">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          Computer Science at UNLV
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-balance text-foreground md:text-7xl">
          {"Hi, I'm "}
          <span className="text-primary">Elena Khoshnam</span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-pretty text-muted-foreground md:text-2xl">
          I build tools that help people make better decisions with data.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            View my projects
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-background/60 px-7 py-3 text-base font-semibold text-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <GithubIcon className="size-4" aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
