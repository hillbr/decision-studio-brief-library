"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Section } from "./section"

const layers = [
  {
    id: "matching",
    label: "Intelligent Matching",
    headline: "Every connection explained. Every recommendation defensible.",
    description: "A hybrid scoring engine that combines structured attributes (discipline, degree, geography) with semantic understanding of research descriptions and historical selection patterns. Every match comes with a transparent rationale card that shows the user exactly why they are seeing it.",
    details: [
      "Multi-dimensional scoring across structured, semantic, and historical signals",
      "Explainability cards on every recommendation: discipline alignment, keyword overlap, geographic match, pattern confidence",
      "User-adjustable weight sliders so scholars and POCs can prioritize what matters to them",
      "Confidence indicators that distinguish strong matches from exploratory ones",
    ],
  },
  {
    id: "lifecycle",
    label: "Lifecycle Awareness",
    headline: "The right information at the right phase.",
    description: "An applicant needs facility recommendations. A Phase 1 scholar needs research neighbors. A Phase 2 scholar needs geographic peers and career trajectory visibility. An alumnus needs mentoring connections. One platform, five fundamentally different experiences, each triggered by where the scholar is in their journey.",
    details: [
      "Dashboard content, matching focus, and available actions change automatically by program phase",
      "Applicants see facility discovery; Phase 1 scholars see peer matching; Phase 2 scholars see career trajectories; alumni see mentoring",
      "Data available for matching deepens at each phase (internship feedback, service assignment, career path)",
      "Retention scholars enter mid-lifecycle with an adjusted onboarding experience",
    ],
  },
  {
    id: "discoverability",
    label: "Structured Discoverability",
    headline: "Found by signal, not by chance.",
    description: "Today, scholars meet peers only through coincidence: a summer internship, a conference overlap, a rumor about someone doing similar work. The platform replaces luck with structured discovery. Scholars become findable by research topic, discipline, facility, geography, and career stage, with full control over what they share.",
    details: [
      "Granular opt-in controls: discoverable? Contact visible? Available for mentoring? Each toggle logged for governance.",
      "'People Like You' matching surfaces the five scholars a user should meet, with a rationale for each",
      "Natural language search across research descriptions, not just keyword filters",
      "'Your Impact' counter shows scholars how many peers found them useful, driving continued opt-in",
    ],
  },
  {
    id: "governance",
    label: "Zero-Moderation Architecture",
    headline: "No content to moderate. By design, not by policy.",
    description: "This is not a social platform with moderation rules bolted on. The architecture itself prevents the problem. There is no messaging. No threads. No comments. No user-generated content of any kind. The platform surfaces structured introductions and terminates at an opt-in contact handoff. Communication happens through channels the scholar already owns.",
    details: [
      "No messaging, no threads, no comments, no content hosting anywhere in the system",
      "Every user flow terminates at a contact handoff (email, phone) not an in-platform conversation",
      "Opt-in controls are logged and auditable for compliance",
      "The architecture makes moderation unnecessary rather than difficult",
    ],
  },
]

export function VisionSection() {
  const [activeLayer, setActiveLayer] = useState("matching")
  const layer = layers.find((l) => l.id === activeLayer)!

  return (
    <Section
      id="vision"
      number="08"
      title="What We Are Building"
      subtitle="The solution in four layers, before you see the prototype"
    >
      <p className="text-[15px] leading-relaxed text-muted-foreground">
        Before we get to timelines and task assignments, here is what the
        prototype will demonstrate. Four capabilities, layered together,
        that turn the SMART program from a scholarship administration system
        into a talent intelligence platform.
      </p>

      {/* Tabs */}
      <div className="mt-8 flex gap-1 border-b border-border">
        {layers.map((l) => (
          <button
            key={l.id}
            onClick={() => setActiveLayer(l.id)}
            className={cn(
              "px-4 py-2.5 text-[13px] font-medium transition-colors",
              activeLayer === l.id
                ? "border-b-2 border-foreground text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          {layer.label}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-bold text-foreground">{layer.headline}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{layer.description}</p>
        <div className="mt-6 grid gap-0 md:grid-cols-2">
          {layer.details.map((d, i) => (
            <div key={i} className="flex items-start gap-3 border-b border-border/60 py-4 md:odd:pr-6 md:even:pl-6 md:even:border-l">
              <span className="mt-0.5 font-mono text-[10px] text-muted-foreground/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[14px] leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Promise */}
      <div className="mt-12 border-t-2 border-foreground pt-8 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          What This Adds Up To
        </p>
        <p className="mx-auto mt-4 max-w-xl font-serif text-xl font-bold leading-snug text-balance text-foreground md:text-2xl">
          A platform where every scholar, at every phase, can see exactly
          who they should know and exactly why.
        </p>
        <p className="mx-auto mt-3 max-w-md text-[14px] text-muted-foreground">
          No social features. No moderation risk. No content to police. Just
          structured intelligence surfaced from data the program already
          collects.
        </p>
      </div>
    </Section>
  )
}
