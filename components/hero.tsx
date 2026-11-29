import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { GITHUB_URL } from '@/lib/portfolio-data'

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <Image
        src="/images/las-vegas-dusk.webp"
        alt=""
        fill
        priority
        quality={70}
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[oklch(0.25_0.05_200)]/70" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[oklch(0.2_0.05_200)]/50 via-[oklch(0.2_0.05_200)]/30 to-transparent md:bg-gradient-to-r md:from-[oklch(0.2_0.05_200)]/60 md:via-[oklch(0.2_0.05_200)]/35"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-5xl px-5 pb-20 pt-20 md:px-8 md:pb-32 md:pt-36">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          Computer Science at UNLV
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-balance text-white md:text-7xl">
          {"Hi, I'm Elena Khoshnam"}
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-pretty text-white md:text-2xl">
          I build tools that help people make better decisions with data.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            View my projects
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <GithubIcon className="size-4" aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
