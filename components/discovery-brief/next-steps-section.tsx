import { Section } from "./section"

const steps = [
  {
    phase: "This Week",
    date: "Feb 25 to 28, 2026",
    items: [
      { owner: "Brandon", action: "Distribute discovery brief for team review, comments validation" },
      { owner: "Janna, Heather, Jessica", action: "Review storyboards and personas against their scholar journey write-up (already provided). Flag gaps, validate pain points, confirm language accuracy." },
      { owner: "Janna, Heather", action: "Share SIMS data table headers (scholar profiles, facilities, applications). Field names only, no PII. This is needed to validate the matching model inputs." },
      { owner: "Belqees", action: "Assess ServiceNow compatibility: Can Python run in SIMS? Can a custom frontend embed in the Scholar Portal? Document fallback architectures." },
      { owner: "Nathan", action: "Build notional matching algorithm with synthetic data based on provided headers. Output format: structured match card with dimension scores and 'because' statement." },
    ],
  },
  {
    phase: "Next Week",
    date: "Mar 2 to 6, 2026",
    items: [
      { owner: "Brandon", action: "Generate hi-fi prototype: applicant facility discovery, scholar matching with explainability, lifecycle dashboard. All four persona flows operational with synthetic data." },
      { owner: "Nathan + Brandon", action: "Sync on matching output format: field structure, rationale text, explainability card content, and confidence score presentation" },
      { owner: "Brant + Tom", action: "Develop pitch structure using the EY alignment mapping from Section 10. Claims: what we assert. Warrants: why the audience should believe it (EY findings). Grounds: what the prototype demonstrates (specific storyboard moments)." },
      { owner: "Team", action: "Review session: Does the prototype walkthrough hold up? Are we in the ballpark?" },
    ],
  },
  {
    phase: "Following Weeks",
    date: "Mar 9+, 2026",
    items: [
      { owner: "Janna", action: "Present functional prototype and storyboard walkthrough to client. Frame around deputy's AI interest and EY findings. This is a working session designed to produce a decision, not a demo designed to impress." },
      { owner: "Team", action: "Iterate based on client feedback, scope refinement, and ServiceNow technical assessment" },
      { owner: "Brant + Tom", action: "Incorporate SMART talent intelligence layer as a win theme in recompete readiness strategy. Map directly to the 'Architects of a federal STEM talent ecosystem' positioning." },
    ],
  },
]

const prototypeScope = [
  "Synthetic scholar dataset with structured attributes and short research text",
  "Matching engine mock with hybrid scoring (structured + semantic + historical)",
  "Explainability cards: transparent 'why' for every match with dimension breakdown",
  "Lifecycle toggle showing dashboard evolution across all five phases",
  "Applicant-to-facility recommendation with explanation",
  "Opt-in discoverability toggles with 'Your Impact' counter",
  "No messaging features anywhere (by design, not by disclaimer)",
]

export function NextStepsSection() {
  return (
    <Section
      id="next-steps"
      number="09"
      title="Next Steps and Prototype Scope"
      subtitle="What the prototype must demonstrate and who does what by when"
    >
      {/* Champion Development */}
      <div className="mb-10 border-l-2 border-foreground py-1 pl-6">
        <h3 className="font-serif text-lg font-bold text-foreground">
          Champion Development: Creating the Executive Moment
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
          There is no fired-up executive sponsor today. This has been the
          failure mode every previous attempt. The prototype demo is specifically
          designed to change that.
        </p>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">The Target</h4>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              New deputy director with expressed interest in AI/ML capabilities. Has not committed
              to this concept but has signaled openness.
            </p>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">The Mechanism</h4>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              A working session, not a demo. Walk through the prototype with the
              deputy. Let them interact with matches, see explainability cards,
              and ask "what if" questions in real time.
            </p>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">The Ask</h4>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              The session should end with a decision: fund a pilot, or do not.
              Slides create consideration. Working software creates commitment.
            </p>
          </div>
        </div>
      </div>

      {/* Prototype Scope */}
      <div className="mb-10 border-t border-border pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">
          What the Prototype Must Demonstrate
        </h3>
        <p className="mt-2 text-[14px] text-muted-foreground">
          Enough to shift the conversation from slides to a working demo.
        </p>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {prototypeScope.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Timeline */}
      <div className="flex flex-col gap-0">
        {steps.map((s, i) => (
          <div key={i} className="border-t border-border py-8 first:border-t-0 first:pt-0">
            <div className="flex items-baseline gap-3">
              <h3 className="font-serif text-lg font-bold text-foreground">{s.phase}</h3>
              <span className="font-mono text-[11px] text-muted-foreground/60">{s.date}</span>
            </div>
            <div className="mt-5 flex flex-col gap-0">
              {s.items.map((item, j) => (
                <div
                  key={j}
                  className="flex items-start gap-4 border-b border-border/40 py-3.5 last:border-b-0"
                >
                  <span className="mt-0.5 w-28 shrink-0 font-mono text-[11px] font-semibold text-foreground">
                    {item.owner}
                  </span>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{item.action}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Open Questions */}
      <div className="mt-8 border-t border-border pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">Open Questions</h3>
        <ul className="mt-5 flex flex-col gap-3">
          {[
            "Can Python apps run in ServiceNow/SIMS, or must they be containerized separately?",
            "What specific data fields are available for matching? (Need SIMS table headers to validate scoring model inputs)",
            "Are there governance restrictions on using LLMs to process scholar metadata?",
            "What would drive scholar opt-in? What realistic adoption rate should we target?",
            "Fully synthetic data for prototype, or obfuscated real data?",
            "Success metrics: opt-in rates? Match quality scores? Time-to-connect reduction? Facility POC satisfaction?",
          ].map((q, i) => (
            <li key={i} className="flex items-start gap-3 text-[14px] leading-relaxed text-muted-foreground">
              <span className="mt-0.5 font-mono text-[11px] text-muted-foreground/40">?</span>
              {q}
            </li>
          ))}
        </ul>
      </div>

      {/* Return */}
      <div className="mt-10 border-t-2 border-foreground pt-8 text-center">
        <p className="text-[13px] text-muted-foreground">The answer we are building toward:</p>
        <p className="mt-2 font-serif text-xl font-bold text-foreground">
          We are architects of a federal STEM talent ecosystem.
        </p>
      </div>
    </Section>
  )
}
