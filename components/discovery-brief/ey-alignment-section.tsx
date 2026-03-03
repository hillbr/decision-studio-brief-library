import { Section } from "./section"

const alignments = [
  {
    eyRecommendation: "Build a robust SMART network for Phase 2 scholars",
    eySource: "EY IPE, Program Recommendations",
    howWeAddress: "Phase 2 dashboard surfaces cross-facility peers, geographic proximity matches, and career trajectory visualizations. Scholars discover each other through structured matching, not unstructured networking.",
    extension: "We extend this beyond Phase 2 to the full lifecycle. EY recommended networking for service-commitment scholars; we build discoverability across all phases, including applicants and alumni.",
    isExtension: true,
  },
  {
    eyRecommendation: "Establish a SMART alumni association",
    eySource: "EY IPE, Program Recommendations",
    howWeAddress: "Post-Service phase includes alumni opt-in mentoring, career trajectory sharing, and 'Your Impact' counters showing how many current scholars an alumnus has been matched with.",
    extension: "We operationalize this as a product feature rather than an organizational structure. Alumni participate through the same matching interface, not through a separate association requiring its own governance.",
    isExtension: true,
  },
  {
    eyRecommendation: "Increase program understanding among Sponsoring Facility POCs",
    eySource: "EY IPE, Program Recommendations",
    howWeAddress: "Facility POC dashboard provides explainable match cards, historical selection patterns, and cross-facility POC discovery. POCs understand not just who to select, but why the system recommends them.",
    extension: null,
    isExtension: false,
  },
]

export function EyAlignmentSection() {
  return (
    <Section
      id="ey-alignment"
      number="10"
      title="EY Alignment Mapping"
      subtitle="How Scholar Connect addresses, and where it extends beyond, the EY Independent Program Evaluation"
    >
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        The EY Independent Program Evaluation recommends three things that are
        adjacent to but distinct from what we are proposing. EY recommended{" "}
        <strong className="font-semibold text-foreground">networking and community structures</strong>.
        We are proposing a{" "}
        <strong className="font-semibold text-foreground">matching and talent intelligence layer</strong>.
        The mapping below is honest about where these overlap and where we go further.
      </p>

      <div className="mt-8 flex flex-col gap-0">
        {alignments.map((a, i) => (
          <div key={i} className="border-t border-border py-8 first:border-t-0 first:pt-0">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
                  EY Recommendation
                </p>
                <p className="mt-2 font-serif text-[16px] font-bold text-foreground">
                  {a.eyRecommendation}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground/60">{a.eySource}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
                  How Scholar Connect Addresses This
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                  {a.howWeAddress}
                </p>
              </div>
            </div>
            {a.isExtension && a.extension && (
              <div className="mt-5 border-l-2 border-accent py-1 pl-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">
                  Where We Extend Beyond EY
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                  {a.extension}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 border-t-2 border-foreground pt-8">
        <h3 className="font-serif text-lg font-bold text-foreground">Why This Distinction Matters</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          The client has high regard for EY and their reports. Overstating what
          EY recommended risks credibility the moment someone checks. Our
          approach: anchor to EY findings where they align, and clearly frame
          extensions as additional value that builds on (not replaces) their
          recommendations. The matching layer is the mechanism; EY provided the mandate for
          the outcome it delivers.
        </p>
      </div>
    </Section>
  )
}
