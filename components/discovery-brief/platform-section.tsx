import { Section } from "./section"

export function PlatformSection() {
  return (
    <Section
      id="platform"
      number="06"
      title="Platform Behavior and Governance"
      subtitle="What the system does, how it scores, and what it explicitly does not do"
    >
      {/* Core UX Patterns */}
      <div className="grid gap-10 md:grid-cols-2">
        <PatternBlock
          title="'People Like You'"
          description="Every user sees their top matches. Content changes by phase: facilities for applicants, research-adjacent scholars for Degree Pursuit, geographic and career-path peers for Service Commitment, mentoring-seeking scholars for alumni."
        />
        <PatternBlock
          title="'Why You Are Seeing This'"
          description="Every recommendation answers 'why?' with a structured breakdown: dimension scores, keyword overlaps, historical patterns, confidence level. Without explainability, the system fails."
        />
        <PatternBlock
          title="Filters and Search"
          description="Two input modes: free-text natural language queries and structured click-based filters. Dimensions include discipline, location, phase, career stage, facility type, and research area. Results re-rank in real time."
        />
        <PatternBlock
          title="Opt-In Controls"
          description="Granular user-controlled toggles: discoverable? Contact method visible? Available for mentoring? All discoverability is opt-in only. No one appears unless they choose to."
        />
      </div>

      {/* Concrete Example */}
      <div className="mt-12 border-t border-border pt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          Worked Example
        </p>
        <h3 className="mt-3 font-serif text-xl font-bold text-foreground">How Matching Works</h3>
        <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
          Walk through one match to see how inputs become a score. Maya (chemical
          engineering applicant) is matched to Naval Research Laboratory.
        </p>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
              1. Structured Attributes (40%)
            </h4>
            <ul className="mt-3 flex flex-col gap-1.5 text-[13px] leading-relaxed text-muted-foreground">
              <li>Discipline: Chemical Engineering = Materials Science Lab <strong className="text-foreground">+0.84</strong></li>
              <li>Degree Level: BS applicant, lab typically selects BS/MS <strong className="text-foreground">+0.90</strong></li>
              <li>Geography: West Coast preference, lab in DC <strong className="text-muted-foreground">+0.40</strong></li>
            </ul>
            <p className="mt-2 text-[12px] font-semibold text-foreground">Weighted: 0.73</p>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
              2. Semantic Vectors (35%)
            </h4>
            <ul className="mt-3 flex flex-col gap-1.5 text-[13px] leading-relaxed text-muted-foreground">
              <li>Research text overlap with lab mission keywords <strong className="text-foreground">+0.88</strong></li>
              <li>Interest statement cosine similarity <strong className="text-foreground">+0.79</strong></li>
            </ul>
            <p className="mt-2 text-[12px] font-semibold text-foreground">Weighted: 0.84</p>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
              3. Historical Modifier (25%)
            </h4>
            <ul className="mt-3 flex flex-col gap-1.5 text-[13px] leading-relaxed text-muted-foreground">
              <li>3 similar-profile selections in past 5 years <strong className="text-foreground">+0.85</strong></li>
              <li>Retention rate for similar matches: 70% <strong className="text-foreground">+0.75</strong></li>
            </ul>
            <p className="mt-2 text-[12px] font-semibold text-foreground">Weighted: 0.80</p>
          </div>
        </div>

        {/* Composite */}
        <div className="mt-6 border-t border-border pt-5">
          <div className="flex items-baseline justify-between">
            <span className="text-[14px] font-semibold text-foreground">Composite Score</span>
            <span className="font-serif text-2xl font-bold text-foreground">84%</span>
          </div>
          <p className="mt-1 font-mono text-[11px] text-muted-foreground/60">
            (0.40 x 0.73) + (0.35 x 0.84) + (0.25 x 0.80) = 0.84 &middot; Confidence: High
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">What Maya sees:</strong> "84% discipline alignment, overlapping keywords
            (catalysis, polymer synthesis), geographic match, similar past award pattern.
            Confidence: High."
          </p>
        </div>
      </div>

      {/* Multi-Entity Matching */}
      <div className="mt-10 border-t border-border pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">Multi-Entity Matching</h3>
        <p className="mt-2 text-[14px] text-muted-foreground">
          All entities exist in the same embedding space, enabling arbitrary cross-type matching.
        </p>
        <div className="mt-5 flex flex-wrap gap-4">
          {[
            { from: "Applicant", to: "Facility" },
            { from: "Facility", to: "Applicant" },
            { from: "Scholar", to: "Scholar" },
            { from: "Scholar", to: "Alumni" },
            { from: "Scholar", to: "Prof Dev" },
          ].map((match, i) => (
            <span key={i} className="font-mono text-[12px] text-muted-foreground">
              <strong className="text-foreground">{match.from}</strong>
              {" "}&#8596;{" "}
              <strong className="text-foreground">{match.to}</strong>
              {i < 4 && <span className="ml-4 text-border">|</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Hybrid Scoring */}
      <div className="mt-10 border-t border-border pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">Hybrid Scoring Model</h3>
        <div className="mt-5 grid gap-8 md:grid-cols-3">
          <ScoringColumn
            title="Structured Attributes (40%)"
            items={["Degree and discipline", "Degree level (BS/MS/PhD)", "Facility and geography", "Award year and phase"]}
          />
          <ScoringColumn
            title="Semantic Vectors (35%)"
            items={["Research descriptions", "Thesis abstracts", "Interest statements", "Facility mission text"]}
          />
          <ScoringColumn
            title="Historical Modifiers (25%)"
            items={["Facility preference patterns", "Past selection tendencies", "Retention signal analysis", "Career trajectory clustering"]}
          />
        </div>
        <p className="mt-4 text-[12px] text-muted-foreground/60">
          Weights are starting assumptions for the prototype. Production weights would be
          calibrated against historical match outcomes.
        </p>
      </div>

      {/* Data Governance */}
      <div className="mt-10 border-t-2 border-foreground pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">Data Governance</h3>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">Non-Negotiable</p>
        <div className="mt-5 grid gap-0 md:grid-cols-2">
          {[
            { rule: "Opt-in only", detail: "No one is visible unless they choose to be" },
            { rule: "No messaging", detail: "The platform introduces; it does not host discourse" },
            { rule: "No content hosting", detail: "No comments, posts, threads, or feeds" },
            { rule: "Role-based access", detail: "Users see only what their role permits" },
            { rule: "Full activity logging", detail: "All interactions logged for governance" },
            { rule: "Synthetic data in prototype", detail: "No real PII in development or demos" },
          ].map((item, i) => (
            <div key={i} className="flex items-baseline gap-3 border-b border-border/60 py-3">
              <span className="text-[14px] font-semibold text-foreground">{item.rule}</span>
              <span className="text-[13px] text-muted-foreground">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

function PatternBlock({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h3 className="font-serif text-[16px] font-bold text-foreground">{title}</h3>
      <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}

function ScoringColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
        {title}
      </h4>
      <ul className="mt-3 flex flex-col gap-1.5 text-[14px] text-muted-foreground">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
