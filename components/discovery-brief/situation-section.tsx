import { Section } from "./section"

export function SituationSection() {
  return (
    <Section
      id="situation"
      number="01"
      title="Current Situation"
      subtitle="What the triage call exposed and why it matters now"
    >
      {/* Two-column editorial lead */}
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="font-serif text-lg font-bold text-foreground">
            The Surface Request
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Stakeholders want connection. Scholars want visibility into peers.
            Facilities want best-practice sharing. Alumni engagement is informal.
            The EY Independent Program Evaluation recommended building a SMART
            network and alumni association.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-lg font-bold text-foreground">
            The Immediate Pushback
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Slack, Discord, any open forum: all rejected. Moderation risk is too
            high. Past unofficial channels spread misinformation. A
            government-owned social platform creates liability, not value.
          </p>
        </div>
      </div>

      {/* Pivot moment - editorial callout */}
      <div className="mt-12 border-t border-border pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">
          The Pivot Moment
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          The conversation shifted when one question landed:
        </p>
        <p className="mt-4 font-serif text-2xl font-bold italic text-foreground">
          {'"What if we separate matching from messaging?"'}
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          That reframed everything. SMART already does matching (applicants to
          facilities, facilities to applicants) but today it is static, opaque,
          and disconnected from the full scholar lifecycle.
        </p>
      </div>

      {/* Strategic Context */}
      <div className="mt-12 border-t border-border pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">
          Strategic Context
        </h3>
        <div className="mt-6 flex flex-col gap-0">
          <ContextRow
            label="Budget"
            detail="$750K in unplanned option-year funds. Use-it-or-lose-it. Must be obligated by July 2026."
          />
          <ContextRow
            label="Recompete"
            detail="Approaching contract recompete. A working prototype serves as a win theme and strategic differentiator."
          />
          <ContextRow
            label="Prior Attempts"
            detail="Pitched 3x before (EVP, Talent Ignite). Each time, slides replaced demos and the concept was dismissed as a nice-to-have."
          />
          <ContextRow
            label="Client Signal"
            detail="New deputy director has expressed interest in AI/ML capabilities. This is a potential opening, not a commitment."
          />
        </div>
      </div>

      {/* What $750K Buys */}
      <div className="mt-12 border-t border-border pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">
          What $750K Buys
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          This is use-it-or-lose-it money in the current option year. It does not
          fund a production system. It funds a{" "}
          <strong className="font-semibold text-foreground">low-risk investment that de-risks
          the recompete</strong>:
        </p>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          <ScopeCard
            title="Working Prototype"
            detail="Functional matching engine with synthetic data, explainability cards, and lifecycle-aware dashboards across all four personas."
          />
          <ScopeCard
            title="Technical Feasibility"
            detail="Assessment of ServiceNow/SIMS integration pathways. Can a matching layer operate within the existing infrastructure?"
          />
          <ScopeCard
            title="Pilot-Ready Architecture"
            detail="Documented system design ready for production scoping. Not a production deployment, but everything needed to green-light one."
          />
        </div>
        <p className="mt-6 text-[15px] font-semibold text-foreground">
          The goal: convert a concept that has failed as slides into a working
          demo that earns a production mandate at recompete.
        </p>
      </div>

      {/* Organizing Question */}
      <div className="mt-12 border-t-2 border-foreground pt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          The Organizing Question
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          The most important moment in the triage call was not technical. It was
          positional:
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="border-l-2 border-border py-2 pl-6">
            <p className="text-[11px] font-medium text-muted-foreground">Are we...</p>
            <p className="mt-1 font-serif text-lg font-bold text-foreground">
              Administrators of scholarships?
            </p>
          </div>
          <div className="border-l-2 border-foreground py-2 pl-6">
            <p className="text-[11px] font-medium text-muted-foreground">Or...</p>
            <p className="mt-1 font-serif text-lg font-bold text-foreground">
              Architects of a federal STEM talent ecosystem?
            </p>
          </div>
        </div>
        <p className="mt-6 text-[13px] text-muted-foreground">
          Every section of this brief is structured to answer that question.
        </p>
      </div>
    </Section>
  )
}

function ContextRow({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="flex items-baseline gap-4 border-b border-border/60 py-3.5">
      <span className="w-24 shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
        {label}
      </span>
      <span className="text-[14px] leading-relaxed text-muted-foreground">{detail}</span>
    </div>
  )
}

function ScopeCard({ title, detail }: { title: string; detail: string }) {
  return (
    <div>
      <h4 className="font-serif text-[15px] font-bold text-foreground">{title}</h4>
      <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{detail}</p>
    </div>
  )
}
