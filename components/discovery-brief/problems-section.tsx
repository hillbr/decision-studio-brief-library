import { Section } from "./section"

export function ProblemsSection() {
  return (
    <Section
      id="problems"
      number="02"
      title="What the Triage Call Revealed"
      subtitle="Five structural realities beneath the surface discussion"
    >
      <div className="flex flex-col gap-0">
        {/* Problem 1 */}
        <ProblemBlock
          number="01"
          title="Match Transparency: Decision Support Is Opaque"
          description="This is a selection process problem. Applicants choose facilities and facilities choose applicants, but neither side can see the reasoning."
        >
          <div className="mt-5 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="text-[13px] font-bold uppercase tracking-wider text-foreground">Applicants</h4>
              <ul className="mt-3 flex flex-col gap-2">
                {[
                  "Cannot see why facilities were recommended to them",
                  "Cannot see how recommendation scores were derived",
                  "Cannot refine preferences with real signals",
                  "Must nearly complete an application before seeing results",
                ].map((g, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[13px] font-bold uppercase tracking-wider text-foreground">Facilities</h4>
              <ul className="mt-3 flex flex-col gap-2">
                {[
                  "See similarity scores with no rationale",
                  "Cannot see multi-factor alignment indicators",
                  "Cannot access historical selection patterns",
                  "Spend significant time manually reviewing essays",
                ].map((g, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-5 text-[14px] font-semibold text-foreground">
            The data to explain every match already exists. It is not surfaced.
          </p>
        </ProblemBlock>

        {/* Problem 2 */}
        <ProblemBlock
          number="02"
          title="Scholar Discoverability: Talent Intelligence Does Not Exist"
          description="This is a community problem, distinct from selection. Once scholars are in the program, they cannot find each other."
        >
          <ul className="mt-4 flex flex-col gap-2">
            {[
              "Cannot find peers doing similar research across facilities",
              "Cannot see who is at their facility or in their discipline",
              "Cannot see career paths of scholars who came before them",
              "Met peers only by chance during summer internships",
              "One-year awardees (no internship) arrive knowing no one",
            ].map((g, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
                {g}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[14px] font-semibold text-foreground">
            These are phase-specific problems, which strengthens the case for a
            lifecycle-aware architecture.
          </p>
        </ProblemBlock>

        {/* Problem 3 */}
        <ProblemBlock
          number="03"
          title="Moderation Is the Red Line"
          description=""
        >
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            No messaging. No threads. No comments. No content hosting. The
            architecture must deliver structured introductions only. Contact
            happens through channels scholars already own. This is the single
            non-negotiable design constraint and it eliminates every proposal
            that resembles a social platform.
          </p>
          <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
            The storyboards in Section 04 demonstrate that the design inherently
            prevents messaging. Every user flow terminates at an opt-in contact
            handoff, never at an in-platform conversation.
          </p>
        </ProblemBlock>

        {/* Problem 4 */}
        <ProblemBlock
          number="04"
          title="The Lifecycle Exists in Policy, Not in Product"
          description=""
        >
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            SMART tracks a multi-phase journey: Application, Onboarding, Degree
            Pursuit, Service Commitment, Post-Service. Each phase implies
            different user needs, different matching opportunities, and different
            data available. Today those phases are administrative categories, not
            product architecture. Matching logic is fragmented and phase-unaware.
          </p>
        </ProblemBlock>

        {/* Problem 5 */}
        <ProblemBlock
          number="05"
          title="No Connective Intelligence Layer Exists"
          description=""
        >
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            The program has structure: defined phases, stakeholders, data
            systems, award cycles, and service commitments. What it lacks is an
            intelligent layer that makes those structures discoverable,
            explainable, and useful to the people inside them.
          </p>
        </ProblemBlock>
      </div>

      {/* Reframe */}
      <div className="mt-10 border-t-2 border-foreground pt-8">
        <h3 className="font-serif text-xl font-bold text-foreground">The Reframe</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          The program does not need a collaboration tool. It needs a{" "}
          <strong className="font-semibold text-foreground">lifecycle-aware matching and talent intelligence layer</strong>{" "}
          that improves match transparency, creates scholar discoverability,
          eliminates moderation risk, and demonstrates the kind of capability
          that distinguishes an ecosystem architect from a scholarship
          administrator at recompete.
        </p>
      </div>

      {/* Case Study Callout */}
      <div className="mt-12 border border-border bg-card px-8 py-8 shadow-sm">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          Adjacent Case Study
        </p>
        <h3 className="mt-3 font-serif text-xl font-bold text-foreground">
          The LinkedIn Recruiter Analogy
        </h3>
        <div className="mt-3 h-[2px] w-10 bg-foreground" />
        <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
          LinkedIn started as a social network. It was noisy, unfocused, and
          had a moderation problem. LinkedIn Recruiter took a fundamentally
          different approach: it did not help people talk to each other. It built
          a{" "}
          <strong className="font-semibold text-foreground">structured matching layer on top of existing profile data</strong>,
          surfaced explainable recommendations ({"\""}why you are seeing this
          candidate{"\""}) and let recruiters act on signal rather than scroll
          through noise.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          That is the exact structural move we are proposing for SMART: take
          existing program data and build a matching intelligence layer that surfaces
          connections without hosting conversations.
        </p>
        <div className="mt-8 grid gap-px border-t border-border md:grid-cols-3">
          <AnalogyStat
            label="What LinkedIn Started With"
            value="Profiles + connections"
            subtext="Noisy feed, open messaging, moderation headache"
          />
          <AnalogyStat
            label="What Recruiter Built"
            value="Structured matching"
            subtext="Explainable recommendations, no open forum"
          />
          <AnalogyStat
            label="What We Are Proposing"
            value="Same structural move"
            subtext="SMART data into explainable matches, zero open comms"
          />
        </div>
        <p className="mt-6 text-[13px] leading-relaxed text-muted-foreground">
          The framing matters because the instinct will be to build a
          communication tool. Every past attempt failed because it was positioned
          that way. Matching intelligence is a fundamentally different product
          category with a fundamentally different risk profile.
        </p>
      </div>
    </Section>
  )
}

function ProblemBlock({
  number,
  title,
  description,
  children,
}: {
  number: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="border-b border-border/60 py-8 first:pt-0 last:border-b-0">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground/50">
          {number}
        </span>
        <h3 className="font-serif text-lg font-bold text-foreground">
          {title}
        </h3>
      </div>
      {description && (
        <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {children}
    </div>
  )
}

function AnalogyStat({
  label,
  value,
  subtext,
}: {
  label: string
  value: string
  subtext: string
}) {
  return (
    <div className="pt-5 md:pr-6">
      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">{label}</p>
      <p className="mt-1.5 font-serif text-[15px] font-bold text-foreground">{value}</p>
      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{subtext}</p>
    </div>
  )
}
