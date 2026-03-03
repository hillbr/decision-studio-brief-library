export function BriefHeader() {
  return (
    <header className="relative overflow-hidden bg-primary pb-16 pt-12">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent" />
        <div className="absolute -bottom-10 -left-10 h-60 w-60 rounded-full bg-accent" />
      </div>
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/60">
            Decision Studio
          </p>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl">
            Discovery Brief
          </h1>
          <div className="mt-1 h-1 w-16 rounded-full bg-accent" />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold text-primary-foreground">
              OSD SMART Scholar Connect
            </h2>
            <p className="text-sm font-medium text-primary-foreground/70">
              From Static Administration to Structured Talent Intelligence
            </p>
            <p className="leading-relaxed text-primary-foreground/80">
              A lifecycle-aware matching layer that turns existing program data
              into explainable scholar-to-facility and peer-to-peer connections,
              without becoming a social platform.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              <InfoBlock label="Client" value="DoD SMART Program" />
              <InfoBlock label="Date" value="February 25, 2026" />
              <InfoBlock label="Budget" value="$750K (Option Year)" />
              <InfoBlock label="Deadline" value="Obligate by July 2026" />
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-lg bg-primary-foreground/10 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
            Core Thesis
          </p>
          <p className="mt-2 text-sm leading-relaxed text-primary-foreground/90">
            The SMART program already holds enough structured and textual data to
            power an explainable, lifecycle-aware recommendation system. The key
            design move: separate{" "}
            <strong className="text-primary-foreground">matching</strong> from{" "}
            <strong className="text-primary-foreground">messaging</strong>.
            Surface intelligent introductions. Never host discourse.
          </p>
        </div>
      </div>
    </header>
  )
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-primary-foreground/10 px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/50">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold text-primary-foreground">
        {value}
      </p>
    </div>
  )
}
