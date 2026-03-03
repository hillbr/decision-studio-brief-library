"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Section } from "./section"

const personas = [
  {
    id: "applicant",
    label: "Applicant",
    name: "Maya Chen",
    role: "Prospective SMART Scholar",
    phase: "Application (Aug to Dec)",
    quote: "I want to understand why these facilities are recommended. I should not have to guess.",
    bio: "Junior in chemical engineering at UC Davis. Applying during the Aug to Dec window. Knows she wants DoD research but has no visibility into which of 200+ facilities fits her work.",
    goals: [
      "See which facilities match her research interests and career goals",
      "Understand why a facility was recommended",
      "Refine preferences based on real signals, not guesswork",
    ],
    painPoints: [
      "Facility pages are dense and indistinguishable",
      "Recommendation tool requires near-complete application before surfacing results",
      "Recommendations appear with no explanation of derivation",
    ],
    platformExpectation: "A guided interface that asks about her interests, shows recommended facilities with clear rationale, and lets her refine preferences step by step.",
    realQuotes: [
      {
        quote: "It is difficult to understand what other similar positions are available at other facilities across the country.",
        source: "EY Independent Program Evaluation, Scholar Interview",
      },
    ],
  },
  {
    id: "scholar-p1",
    label: "Phase 1 Scholar",
    name: "James Rodriguez",
    role: "Active SMART Scholar (Degree Pursuit)",
    phase: "Phase 1: Degree Pursuit",
    quote: "I want to know who else is doing what I am doing, not just by discipline, but by actual research adjacency.",
    bio: "Second-year PhD candidate in aerospace engineering at Georgia Tech. Funded by SMART, assigned to a Navy research lab. Completed first summer internship. Wants to find scholars doing adjacent propulsion research.",
    goals: [
      "Discover scholars doing similar research across facilities",
      "Find a peer mentor one to two years ahead in the same discipline",
      "Surface relevant professional development opportunities",
    ],
    painPoints: [
      "No visibility into who else in SMART studies similar topics",
      "Met other scholars only by chance during internship",
      "Heard about a seed-grant recipient doing related work but cannot find them",
    ],
    platformExpectation: "Opens his dashboard and sees 'People Like You': top five scholars matched by research adjacency, each with a clear explanation of why the match was surfaced.",
    realQuotes: [
      {
        quote: "Some sort of directory, or a formal mentorship network... where it'd be a one-on-one type thing. You could have some SMART Scholars who are interested in helping out younger SMART Scholars that are matched somewhere along interests or phases.",
        source: "EY Independent Program Evaluation, Scholar Interview",
      },
    ],
  },
  {
    id: "scholar-p2",
    label: "Phase 2 Scholar",
    name: "Aisha Thompson",
    role: "Service Commitment Employee",
    phase: "Phase 2: Service Commitment",
    quote: "I want to see who followed a path like mine. Where did they end up?",
    bio: "Recently graduated with an MS in cybersecurity. Just started full-time at an Army lab in Alabama. One-year awardee, so no internship: she arrived knowing no one.",
    goals: [
      "Find other SMART scholars at or near her facility",
      "See career trajectories of alumni who walked similar paths",
      "Access mentoring from experienced professionals",
    ],
    painPoints: [
      "No internship meant no early peer network",
      "Isolated as a young professional in an unfamiliar city",
      "No official channel to connect with scholars who share her experience",
    ],
    platformExpectation: "A career trajectory view showing alumni who had similar paths, geographic proximity matches, and an opt-in toggle to make herself discoverable to future one-year awardees.",
    realQuotes: [
      {
        quote: "It is difficult to understand what other similar positions are available at other facilities across the country.",
        source: "EY Independent Program Evaluation, Scholar Interview",
      },
      {
        quote: "Some sort of directory, or a formal mentorship network... matched somewhere along interests or phases.",
        source: "EY Independent Program Evaluation, Scholar Interview",
      },
    ],
  },
  {
    id: "sf-poc",
    label: "Facility POC",
    name: "Dr. Mark Patel",
    role: "Sponsoring Facility Point of Contact",
    phase: "All Phases",
    quote: "I need defensible alignment signals, not just a similarity score.",
    bio: "Branch chief at an Air Force research lab. Has sponsored eight SMART scholars over five years. Wants to improve his selection process and learn what other facility POCs are doing well.",
    goals: [
      "Discover applicants who are a strong mission fit, not just a degree match",
      "Understand multi-factor alignment beyond GPA and discipline",
      "Connect with peer POCs across DoD components",
    ],
    painPoints: [
      "Selection portal shows similarity scores with no rationale",
      "No channel to reach other facility POCs for best-practice sharing",
      "Spends significant time manually reviewing lengthy applicant essays",
    ],
    platformExpectation: "Reviews applicants with explainable match cards: discipline alignment, historical selection patterns, overlapping research keywords, and a confidence score with transparent derivation.",
    realQuotes: [
      {
        quote: "Increase program understanding among SF POCs.",
        source: "EY Independent Program Evaluation, Recommendation",
      },
    ],
  },
]

export function PersonasSection() {
  const [activePersona, setActivePersona] = useState("applicant")
  const persona = personas.find((p) => p.id === activePersona)!

  return (
    <Section
      id="personas"
      number="03"
      title="User Personas"
      subtitle="Who walks through the platform and what they expect to see"
    >
      {/* Persona tabs */}
      <div className="flex gap-1 border-b border-border">
        {personas.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePersona(p.id)}
            className={cn(
              "px-4 py-2.5 text-[13px] font-medium transition-colors",
              activePersona === p.id
                ? "border-b-2 border-foreground text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Persona detail */}
      <div className="mt-8">
        {/* Name + Meta */}
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground font-serif text-lg font-bold text-background">
            {persona.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-foreground">{persona.name}</h3>
            <p className="text-[14px] text-muted-foreground">{persona.role}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground/60">
              {persona.phase}
            </p>
          </div>
        </div>

        <blockquote className="mt-6 border-l-2 border-foreground py-1 pl-5 font-serif text-lg italic text-foreground">
          {`"${persona.quote}"`}
        </blockquote>

        <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">{persona.bio}</p>

        {/* Three columns */}
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
              Goals
            </h4>
            <ul className="mt-3 flex flex-col gap-2.5">
              {persona.goals.map((g, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-chart-4" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
              Pain Points
            </h4>
            <ul className="mt-3 flex flex-col gap-2.5">
              {persona.painPoints.map((pp, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-destructive" />
                  {pp}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
              Platform Expectation
            </h4>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              {persona.platformExpectation}
            </p>
          </div>
        </div>

        {/* Real Quotes */}
        <div className="mt-8 border-t border-border pt-6">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
            What Real Scholars Said
          </h4>
          <div className="mt-4 flex flex-col gap-4">
            {persona.realQuotes.map((rq, i) => (
              <div key={i}>
                <blockquote className="text-[14px] italic leading-relaxed text-foreground">
                  {`"${rq.quote}"`}
                </blockquote>
                <p className="mt-1 text-[11px] text-muted-foreground/60">{rq.source}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
