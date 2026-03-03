"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Section } from "./section"

interface StoryStep {
  screen: string
  action: string
  systemBehavior: string
  userSees: string
}

interface Storyboard {
  id: string
  label: string
  persona: string
  scenario: string
  metaphor: string
  steps: StoryStep[]
  outcome: string
}

const storyboards: Storyboard[] = [
  {
    id: "applicant",
    label: "Applicant",
    persona: "Maya Chen, Applicant",
    scenario:
      "Maya is mid-application and wants to understand which facilities align with her chemical engineering research. She has completed her profile and is now exploring recommendations.",
    metaphor:
      "A structured federal STEM conference with intelligent introductions. She states her interests and gets curated recommendations. She never stands in a public forum.",
    steps: [
      {
        screen: "Guided Profile Builder",
        action: "Completes interest profile through a step-by-step guided flow",
        systemBehavior: "Collects structured attributes (degree, discipline, research interests, geography) and free-text research description",
        userSees: "Clean, guided flow asking focused questions one at a time with a progress indicator showing completion",
      },
      {
        screen: "Facility Recommendations",
        action: "Views personalized list of recommended sponsoring facilities",
        systemBehavior: "Hybrid matching: structured attributes + semantic vector matching on research text + historical selection pattern modifier",
        userSees: "Top 5 to 8 facilities as cards, each with a match confidence indicator and a 'Why You Are Seeing This' rationale",
      },
      {
        screen: "Match Explainability Card",
        action: "Clicks into a facility to understand the match rationale",
        systemBehavior: "Surfaces weighted scoring breakdown: discipline alignment, research keyword overlap, geographic match, historical patterns",
        userSees: "84% discipline alignment, overlapping keywords (catalysis, polymer synthesis), geographic match, similar past award pattern. Confidence: High.",
      },
      {
        screen: "Preference Refinement",
        action: "Adjusts priorities: weights research fit above geography",
        systemBehavior: "Matching weights recalculate in real time; facility list re-ranks",
        userSees: "Weight sliders and filters. List re-sorts immediately. Rationale updates to reflect new priorities.",
      },
      {
        screen: "Facility Detail View",
        action: "Explores a specific facility in depth",
        systemBehavior: "Surfaces AI-generated facility summary from metadata, plus aggregate scholar data (disciplines, typical award patterns)",
        userSees: "Readable facility profile with a concise summary, key stats, and relevant context instead of raw text",
      },
    ],
    outcome: "Maya submits her application with high-confidence facility preferences, understanding exactly why each was recommended.",
  },
  {
    id: "phase1",
    label: "Phase 1 Scholar",
    persona: "James Rodriguez, Phase 1 Scholar",
    scenario:
      "James returned from his summer internship and wants to find SMART scholars doing adjacent propulsion research. He heard about a seed-grant recipient doing related work but has no way to find them.",
    metaphor:
      "A research conference badge system that knows your interests and surfaces the five people you should meet, without requiring you to scan a crowd.",
    steps: [
      {
        screen: "Scholar Dashboard",
        action: "Logs in and sees Phase 1 dashboard",
        systemBehavior: "Lifecycle-aware: Phase 1 view emphasizes research adjacency, peer connections, professional development. Differs from applicant or Phase 2 views.",
        userSees: "Three sections: 'People Like You' (top matches), 'Research Neighbors' (semantic similarity), 'Professional Development' (relevant opportunities)",
      },
      {
        screen: "People Like You",
        action: "Reviews top five scholar matches",
        systemBehavior: "Semantic matching on research descriptions + structured matching on discipline, degree level, facility type, award year",
        userSees: "Five scholar cards with name, institution, discipline, research focus, and 'Why This Match' rationale",
      },
      {
        screen: "Scholar Profile",
        action: "Clicks into a matched scholar to learn more",
        systemBehavior: "Shows AI-generated summary from metadata, structured attributes, and opted-in contact info if the scholar has enabled discoverability",
        userSees: "Concise profile with research summary, key attributes, and contact method (if opted in). No free-form bio required.",
      },
      {
        screen: "Research Adjacency Explorer",
        action: "Searches for scholars working on specific propulsion topics",
        systemBehavior: "Natural language query parsed against semantic embeddings; click-based structured filters also available",
        userSees: "Search bar plus structured filters. Results as ranked match cards with relevance indicators and explainability.",
      },
      {
        screen: "Opt-In Controls",
        action: "Updates his own discoverability settings",
        systemBehavior: "Granular opt-in toggles: discoverable? Contact visible? Available for peer mentoring? All logged for governance.",
        userSees: "Simple toggles controlling visibility. He opts in for research-topic discovery and peer mentoring but keeps email private.",
      },
    ],
    outcome: "James discovers three scholars doing adjacent propulsion research, including a seed-grant recipient whose work overlaps his thesis. He contacts them through their opted-in method.",
  },
  {
    id: "phase2",
    label: "Phase 2 Scholar",
    persona: "Aisha Thompson, Phase 2 Scholar",
    scenario:
      "Aisha is 24, just started full-time at an Army lab in Alabama. One-year awardee, no internship, arrived knowing no one. She wants to find peers nearby and see where alumni like her ended up.",
    metaphor:
      "A GPS for your career within the DoD: showing not just where you are, but where others like you have traveled and who is nearby right now.",
    steps: [
      {
        screen: "Phase 2 Dashboard",
        action: "Logs in and sees service-commitment dashboard",
        systemBehavior: "Phase 2 emphasis: geographic proximity, career trajectory visibility, cross-facility peers, ambassador pathways",
        userSees: "'Scholars Near You' (geographic matches), 'Career Trajectories' (alumni paths), 'Cross-Facility Peers' (similar roles elsewhere)",
      },
      {
        screen: "Scholars Near You",
        action: "Explores who is at or near her facility",
        systemBehavior: "Geographic proximity + facility assignment data. Shows same-city, same-facility, commuting-distance matches.",
        userSees: "List of nearby scholars with facility, discipline, and connection type (same facility, same city, same discipline)",
      },
      {
        screen: "Career Trajectory View",
        action: "Explores where alumni with similar backgrounds ended up",
        systemBehavior: "Historical analysis: identifies alumni with similar discipline, facility type, career stage and surfaces their aggregated paths",
        userSees: "Trajectory visualization: '40% stayed at facility, 25% moved within DoD, 20% pursued PhD, 15% transitioned to private sector'",
      },
      {
        screen: "Alumni Mentor Discovery",
        action: "Searches for alumni who opted in as mentors",
        systemBehavior: "Filters alumni by mentoring toggle, matched by discipline and career-stage relevance",
        userSees: "Curated mentor list with AI-generated summaries, career path, contact method, and 'Why This Mentor' rationale",
      },
      {
        screen: "Profile and Opt-In",
        action: "Makes herself discoverable to help future one-year awardees",
        systemBehavior: "Opt-in controls for discoverability, mentoring availability, contact sharing. Activity logged.",
        userSees: "Toggle switches plus 'Your Impact': 'You are discoverable to 12 scholars at your facility and 34 in your discipline.'",
      },
    ],
    outcome: "Aisha discovers two scholars at her facility she never knew existed, connects with a cybersecurity alumna, and opts in to help future one-year awardees.",
  },
  {
    id: "facility",
    label: "Facility POC",
    persona: "Dr. Mark Patel, Facility POC",
    scenario:
      "Dr. Patel is reviewing applicants during the selection period and wants more defensible alignment signals beyond GPA and discipline codes.",
    metaphor:
      "An executive recruiter's dashboard that surfaces the 'why' behind every candidate: not just a stack rank, but an argument for each match.",
    steps: [
      {
        screen: "Selection Dashboard",
        action: "Opens applicant review dashboard",
        systemBehavior: "Hybrid scoring: structured matching + semantic matching on research text + historical selection pattern modifier",
        userSees: "Ranked applicant list with match scores. Each shows an AI-generated summary instead of requiring full essay review.",
      },
      {
        screen: "Applicant Match Card",
        action: "Reviews a specific applicant's explainable match rationale",
        systemBehavior: "Generates a structured 'because' statement for every match, breaking down scoring dimensions transparently",
        userSees: "84% discipline alignment (Materials Science), similar past selection pattern, overlapping keywords (composite structures, fatigue analysis), geographic match. Confidence: High.",
      },
      {
        screen: "Historical Pattern Context",
        action: "Explores what his facility has historically selected",
        systemBehavior: "Aggregated analysis: past disciplines, degree levels, research areas, retention rates",
        userSees: "8 scholars over 5 years. 75% MS-level, 60% materials science or related. Retention after service commitment: 62%.",
      },
      {
        screen: "Cross-Facility POC Discovery",
        action: "Looks for peer POCs at similar facilities",
        systemBehavior: "Facility-to-facility matching: similar mission, similar scholar disciplines, similar onboarding challenges",
        userSees: "Peer facilities and POCs (if opted in) with rationale: 'Similar mission profile, both sponsor materials science scholars.'",
      },
    ],
    outcome: "Dr. Patel makes a selection decision he can defend with data. He also discovers a Navy-lab POC sponsoring similar scholars and compares onboarding approaches.",
  },
]

export function StoryboardsSection() {
  const [activeBoard, setActiveBoard] = useState("applicant")
  const board = storyboards.find((s) => s.id === activeBoard)!

  return (
    <Section
      id="storyboards"
      number="04"
      title="User Storyboards"
      subtitle="Step-by-step walkthrough of what each persona experiences on the platform"
    >
      {/* Tabs */}
      <div className="flex gap-1 border-b border-border">
        {storyboards.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveBoard(s.id)}
            className={cn(
              "px-4 py-2.5 text-[13px] font-medium transition-colors",
              activeBoard === s.id
                ? "border-b-2 border-foreground text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-0">
        {/* Scenario + Metaphor */}
        <div className="pb-8">
          <h3 className="font-serif text-lg font-bold text-foreground">{board.persona}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{board.scenario}</p>
          <div className="mt-4 border-l-2 border-accent py-1 pl-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">
              Mental Model
            </p>
            <p className="mt-1 text-[14px] italic leading-relaxed text-foreground">
              {board.metaphor}
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-0">
          {board.steps.map((step, i) => (
            <div key={i} className="flex gap-5 border-t border-border/60 py-6">
              <span className="mt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">
                  {step.screen}
                </p>
                <h4 className="mt-1 text-[15px] font-semibold text-foreground">{step.action}</h4>
                <div className="mt-4 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-foreground">
                      What the User Sees
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                      {step.userSees}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60">
                      Under the Hood
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                      {step.systemBehavior}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Outcome */}
        <div className="border-t-2 border-foreground pt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
            Outcome
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground">{board.outcome}</p>
        </div>
      </div>
    </Section>
  )
}
