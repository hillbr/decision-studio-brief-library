export function CoverPage() {
  return (
    <div className="flex min-h-[calc(100vh-57px)] flex-col justify-between px-8 py-8 md:px-16 md:py-10">
      <div className="mx-auto w-full max-w-4xl">
        {/* Kicker */}
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Decision Studio &middot; February 2026
        </p>

        {/* Title */}
        <h1 className="mt-6 font-serif text-5xl font-bold leading-[1.08] tracking-tight text-foreground md:text-7xl">
          OSD SMART
          <br />
          Scholar Connect
        </h1>

        {/* Subtitle */}
        <p className="mt-4 font-serif text-xl font-normal italic text-muted-foreground md:text-2xl">
          From Static Administration to Structured Talent Intelligence
        </p>

        {/* Rule */}
        <div className="mt-7 h-px w-full bg-border" />

        {/* Core Thesis */}
        <div className="mt-7">
          <p className="text-lg leading-relaxed text-foreground">
            A lifecycle-aware matching layer that turns existing program data
            into explainable scholar-to-facility and peer-to-peer connections,
            without becoming a social platform.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            The SMART program already holds enough structured and textual data to
            power an explainable, lifecycle-aware recommendation system. The key
            design move:{" "}
            <strong className="font-semibold text-foreground">
              separate matching from messaging
            </strong>
            . Surface intelligent introductions. Never host discourse.
          </p>
        </div>

        {/* Rule */}
        <div className="mt-7 h-px w-full bg-border" />

        {/* Metadata Row */}
        <div className="mt-6 grid grid-cols-3 gap-8">
          <MetaBlock label="Client" value="DoD SMART Program" />
          <MetaBlock label="Budget" value="$750K (Option Year)" />
          <MetaBlock label="Deadline" value="Obligate by July 2026" />
        </div>
      </div>

      {/* LMI Byline pinned to bottom */}
      <div className="mx-auto mt-6 w-full max-w-4xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          Prepared by
        </p>
        <p className="mt-1 font-serif text-sm font-semibold text-foreground">
          Brandon Hill
        </p>
      </div>
    </div>
  )
}

function MetaBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60">
        {label}
      </p>
      <p className="mt-1.5 text-[15px] font-semibold text-foreground">{value}</p>
    </div>
  )
}
