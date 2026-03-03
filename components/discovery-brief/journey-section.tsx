"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Section } from "./section"

const phases = [
  {
    id: "application",
    label: "Application",
    period: "Aug to Dec",
    matchingFocus: [
      "Facility recommendations with explainability",
      "Preference refinement using intelligent signals",
      "Guided profile building",
    ],
    uxBehavior: [
      "'People Like You' shows facilities, not people",
      "'Why You Are Seeing This' explains every facility match",
      "Filters: discipline, location, mission area, facility size",
    ],
    interfaceEvolution: "Facility-focused. The user is exploring outward: discovering where they might go.",
  },
  {
    id: "onboarding",
    label: "Onboarding",
    period: "Apr to Jul",
    matchingFocus: [
      "Peer orientation: who else is starting at your facility?",
      "Early community awareness across your discipline",
      "Professional development signals for incoming scholars",
    ],
    uxBehavior: [
      "'People Like You' shifts to incoming cohort matches",
      "'Why You Are Seeing This' emphasizes shared facility, discipline, start date",
      "Opt-in controls introduced: choose whether to be discoverable to your cohort",
    ],
    interfaceEvolution: "People-focused. The user is looking inward: discovering who shares their context.",
  },
  {
    id: "degree",
    label: "Degree Pursuit",
    period: "1 to 5 Years",
    matchingFocus: [
      "Research adjacency via semantic matching on thesis and research text",
      "Alumni trajectory clustering: who followed similar paths?",
      "Professional development relevant to current trajectory",
      "Internship cohort discovery: who else is at my facility this summer?",
    ],
    uxBehavior: [
      "'People Like You' shows research-adjacent scholars and peer mentors",
      "'Why You Are Seeing This' highlights keyword overlap and trajectory similarity",
      "Filters: discipline, research area, career stage, facility, geography",
      "Free-text search: 'scholars doing propulsion research at Navy labs'",
    ],
    interfaceEvolution: "Research-focused. The user is looking laterally: discovering who is doing what they do.",
  },
  {
    id: "service",
    label: "Service Commitment",
    period: "1 to 5 Years",
    matchingFocus: [
      "Cross-facility peers in similar roles",
      "Career band visibility: where do people like you end up?",
      "Geographic proximity: who is near you?",
      "Ambassador pathways: leadership and mentoring opportunities",
    ],
    uxBehavior: [
      "'People Like You' shows geographic and career-trajectory matches",
      "'Why You Are Seeing This' includes proximity, role similarity, career overlap",
      "Career trajectory view: aggregated alumni paths",
      "Opt-in: toggle to become a mentor or ambassador",
    ],
    interfaceEvolution: "Career-focused. The user is looking forward: discovering where they might go next.",
  },
  {
    id: "postservice",
    label: "Post-Service",
    period: "Ongoing",
    matchingFocus: [
      "Alumni opt-in mentoring: connect with current scholars",
      "Long-term SMART network identity",
      "Alumni-to-alumni professional connections",
    ],
    uxBehavior: [
      "'People Like You' shows current scholars seeking mentors in your discipline",
      "'Why You Are Seeing This' highlights mentoring relevance and career alignment",
      "Opt-in controls: mentoring, contact method, discoverability",
      "'Your Impact': how many scholars you have been matched with",
    ],
    interfaceEvolution: "Contribution-focused. The user is looking back: helping those who follow the path they walked.",
  },
]

export function JourneySection() {
  const [activePhase, setActivePhase] = useState("application")
  const phase = phases.find((p) => p.id === activePhase)!

  return (
    <Section
      id="journey"
      number="05"
      title="Lifecycle-Aware Platform Behavior"
      subtitle="The interface evolves with the user. Matching logic and content change by phase."
    >
      {/* Timeline row */}
      <div className="flex gap-0 border-b border-border">
        {phases.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePhase(p.id)}
            className={cn(
              "flex-1 py-3 text-center text-[12px] font-medium transition-colors",
              activePhase === p.id
                ? "border-b-2 border-foreground text-foreground"
                : "text-muted-foreground/60 hover:text-foreground"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Phase Detail */}
      <div className="mt-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-xl font-bold text-foreground">{phase.label}</h3>
          <span className="font-mono text-[11px] text-muted-foreground/60">
            {phase.period}
          </span>
        </div>

        <p className="mt-4 border-l-2 border-foreground py-1 pl-5 text-[15px] italic text-foreground">
          {phase.interfaceEvolution}
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
              Matching Focus
            </h4>
            <ul className="mt-3 flex flex-col gap-2.5">
              {phase.matchingFocus.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
              UX Behavior
            </h4>
            <ul className="mt-3 flex flex-col gap-2.5">
              {phase.uxBehavior.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Retention note */}
      <div className="mt-10 border-t border-border pt-6">
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          <strong className="font-semibold text-foreground">Retention Scholars (approximately 9% of participants):</strong>{" "}
          Already employed at their facility before receiving the award.
          They skip site visits and internships, transitioning directly to Service Commitment. The platform
          accounts for their pre-existing facility familiarity and focuses on cross-facility
          research connections and professional development.
        </p>
      </div>
    </Section>
  )
}
