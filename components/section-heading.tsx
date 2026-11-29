export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 md:mb-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-2 flex items-center gap-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
        {title}
        <span className="h-1 w-12 rounded-full bg-accent" aria-hidden="true" />
      </h2>
    </div>
  )
}
