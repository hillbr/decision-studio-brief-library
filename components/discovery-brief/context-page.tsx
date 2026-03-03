export function ContextPage() {
  return (
    <div className="flex min-h-[calc(100vh-57px)] flex-col justify-between px-8 py-8 md:px-16 md:py-10">
      <div className="mx-auto w-full max-w-5xl">
        {/* Kicker */}
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          LMI Decision Studio
        </p>
        <div className="mt-4 h-[3px] w-10 bg-foreground" />

        {/* Title */}
        <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          How We Got Here
        </h2>

        {/* Intro - shortened */}
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
          This is an interactive brief. Navigate with the sidebar, use arrow
          keys, and leave feedback at the bottom of any section.
        </p>

        {/* Single-page process */}
        <div className="mt-8 h-px w-full bg-border" />

        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1fr]">
          {/* Left: the process steps */}
          <div className="flex flex-col gap-5">
            <ProcessStep
              number="01"
              title="Triage Call"
              description="Strategic Solutions identified an opportunity within the SMART program's option year. The question: can we build something meaningful for $750K that positions LMI for the recompete?"
            />
            <ProcessStep
              number="02"
              title="Stakeholder Discovery"
              description="We collected program documents, the EY Independent Program Evaluation, existing system details (SIMS, ServiceNow), and scholar journey write-ups from program leadership."
            />
            <ProcessStep
              number="03"
              title="This Interactive Brief"
              description="Everything we learned, synthesized into a structured argument: the problem, the users, what they would experience, and the foundation for a working prototype."
            />
          </div>

          {/* Right: callout box */}
          <div className="border border-border bg-card px-7 py-6 shadow-sm">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
              What Prompted This Work
            </p>
            <div className="mt-3 h-[2px] w-8 bg-foreground" />
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              The SMART program is approaching a contract recompete. The
              current support contract covers administration: processing
              applications, managing awards, coordinating with facilities.
              That work is necessary, but it is not differentiating.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Multiple prior attempts at scholar community features failed.
              The EY evaluation confirmed the gap. The triage call
              crystallized the question:
            </p>

            <div className="mt-5 border-l-2 border-foreground/20 pl-5">
              <p className="text-[15px] italic leading-relaxed text-foreground">
                {"\""}The client has appetite for AI. They have said so
                directly. But every prior attempt at scholar community
                building has failed. We need something structurally
                different.{"\""}
              </p>
              <p className="mt-2 text-[13px] text-muted-foreground">
                From the triage conversation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer nav hint */}
      <div className="mx-auto mt-6 w-full max-w-5xl">
        <p className="text-[13px] text-muted-foreground">
          Click <strong className="font-semibold text-foreground">Situation</strong> to begin.
        </p>
      </div>
    </div>
  )
}

function ProcessStep({
  number,
  title,
  description,
}: {
  number: string
  title: string
  description: string
}) {
  return (
    <div className="flex gap-4">
      <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground/40">
        {number}
      </span>
      <div>
        <p className="text-[15px] font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  )
}
