"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { ThumbsUp, ThumbsDown, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type Vote = "up" | "down" | "question"

type VoteRecord = {
  feedback_id: string
  reviewer_name: string
  vote: Vote
}

const feedbackItems = [
  {
    id: "organizing-question",
    section: "Situation",
    source: "Janna",
    feedback: "Positional organizing questions resonate strongly with customer.",
    approach: "Preserve structure. Consider explicitly calling them \"Decision-Framing Questions\" to reinforce strategic positioning.",
  },
  {
    id: "pain-points-outcomes",
    section: "Personas",
    source: "Tom M, Janna, Heather",
    feedback: "Pain points should tie directly to measurable program outcomes (retention, facility transfers, defaults, debt recovery).",
    approach: "Add an \"Impact on Program Outcomes\" sub-section under each persona. For every pain point, explicitly link to: retention %, transfer cost risk, default exposure, satisfaction metrics. Convert narrative pain into measurable consequence.",
  },
  {
    id: "strategic-goal-alignment",
    section: "Personas",
    source: "Heather",
    feedback: "Align with official Strategic Goal: long-term scholar–SF satisfaction alignment.",
    approach: "Introduce a clearly labeled \"Strategic Goal Alignment\" callout box. Position the matching engine as an enabler of this specific goal. Use the exact language of the goal to anchor credibility.",
  },
  {
    id: "realtime-interest-surfacing",
    section: "Storyboards",
    source: "Tom M",
    feedback: "Add real-time recommendations as applicants select interests (dynamic surfacing).",
    approach: "Incorporate progressive recommendation UI into storyboard mockups. Show \"Because you selected X, you may also consider Y\" logic. Keep it visual and simple — no need to show algorithm detail.",
  },
  {
    id: "ai-facility-summaries",
    section: "Storyboards",
    source: "Tom M",
    feedback: "AI-generated facility summaries (with human review). Possibly scrape additional facility info.",
    approach: "Add AI-generated summary block labeled \"Drafted by AI, Reviewed by SF.\" For scraping, flag as Phase 2 capability pending legal/security review. Do not commit in MVP scope.",
  },
  {
    id: "controlled-trajectories",
    section: "Storyboards",
    source: "Tom M",
    feedback: "Phase 2 scholar trajectory visualization using title/GS progression. Avoid highlighting off-ramps.",
    approach: "Show anonymized, aggregated career pathways (e.g., \"Typical progression over 5 years\"). Use percentile bands rather than individual tracking. Avoid attrition visualizations. Frame as inspiration, not guarantee.",
  },
  {
    id: "matching-weights",
    section: "Platform",
    source: "Nathan",
    feedback: "Clarify master matching algorithm vs. adjustable weights.",
    approach: "Recommend default master model with optional, bounded filters (e.g., sliders for geography, discipline, career stage). Avoid full weighting controls initially to reduce complexity and governance risk.",
  },
  {
    id: "accelerated-timeline",
    section: "Constraints",
    source: "Janna",
    feedback: "Interest in moving toward production sooner. Request for ROM.",
    approach: "Develop a phased roadmap: Phase 1 Prototype → Phase 2 Pilot in Scholar Portal → Phase 3 Production Integration. Provide rough ROM ranges for each phase. Clarify infrastructure dependencies early.",
  },
  {
    id: "technical-greenlight",
    section: "Next Steps",
    source: "Nathan D, Belqees R",
    feedback: "Python + AWS EC2 viable. ServiceNow technical feasibility confirmed.",
    approach: "Document lightweight reference architecture (Python API + AWS compute + ServiceNow data integration). Capture integration assumptions explicitly: API access, data tables, security boundaries. Add \"Integration Assumptions\" section to Discovery Brief.",
  },
  {
    id: "deputy-ai-interest",
    section: "Next Steps",
    source: "Heather",
    feedback: "Deputy interested in AI applied to selection portal for applicant–facility matching.",
    approach: "Position as Phase 2 expansion capability. Add a short \"Future Extension: AI-Assisted Selection Portal Matching\" section. Keep scope separate from scholar networking MVP to prevent dilution.",
  },
]

export function FeedbackSection() {
  const [reviewerName, setReviewerName] = useState("")
  const [votes, setVotes] = useState<Record<string, Vote>>({})
  const [allVotes, setAllVotes] = useState<VoteRecord[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    async function loadVotes() {
      const { data } = await supabase
        .from("feedback_votes")
        .select("feedback_id, reviewer_name, vote")
      if (data) {
        setAllVotes(data as VoteRecord[])
      }
    }
    loadVotes()
  }, [supabase])

  const handleVote = (feedbackId: string, vote: Vote) => {
    if (submitted) return
    setVotes((prev) => {
      if (prev[feedbackId] === vote) {
        const { [feedbackId]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [feedbackId]: vote }
    })
  }

  const handleSubmit = async () => {
    if (!reviewerName.trim() || Object.keys(votes).length === 0) return
    setSubmitting(true)

    const voteRecords = Object.entries(votes).map(([feedbackId, vote]) => ({
      feedback_id: feedbackId,
      reviewer_name: reviewerName.trim(),
      vote,
    }))

    const { error } = await supabase.from("feedback_votes").upsert(voteRecords, {
      onConflict: "feedback_id,reviewer_name",
    })

    if (!error) {
      setAllVotes((prev) => [
        ...prev.filter(
          (v) => v.reviewer_name !== reviewerName.trim() || !votes[v.feedback_id]
        ),
        ...voteRecords,
      ])
      setSubmitted(true)
    }
    setSubmitting(false)
  }

  const countByVote = (feedbackId: string, vote: Vote) => {
    return allVotes.filter((v) => v.feedback_id === feedbackId && v.vote === vote).length
  }

  const votersByVote = (feedbackId: string, vote: Vote) => {
    return allVotes
      .filter((v) => v.feedback_id === feedbackId && v.vote === vote)
      .map((v) => v.reviewer_name)
  }

  const totalReviewers = [...new Set(allVotes.map((v) => v.reviewer_name))].length
  const itemsWithMajorityUp = feedbackItems.filter(
    (item) => countByVote(item.id, "up") > totalReviewers / 2
  ).length

  return (
    <div className="mx-auto max-w-5xl px-8 py-10 md:px-16 md:py-14">
      {/* Header */}
      <div className="border-b-[3px] border-foreground pb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Synthesis
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Feedback Review
        </h1>
      </div>

      {/* Timeline */}
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-border pb-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Feedback Captured
          </p>
          <p className="mt-0.5 text-sm font-semibold text-foreground">Feb 26–27</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Synthesis Window
          </p>
          <p className="mt-0.5 text-sm font-semibold text-foreground">Mar 2</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Reviewers
          </p>
          <p className="mt-0.5 text-sm font-semibold text-foreground">{totalReviewers} submitted</p>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-6 text-[14px] leading-relaxed text-muted-foreground">
        Review each item and vote:{" "}
        <span className="inline-flex items-center gap-1 text-green-700"><ThumbsUp className="h-3.5 w-3.5" /> agree</span>,{" "}
        <span className="inline-flex items-center gap-1 text-red-700"><ThumbsDown className="h-3.5 w-3.5" /> disagree</span>, or{" "}
        <span className="inline-flex items-center gap-1 text-amber-700"><HelpCircle className="h-3.5 w-3.5" /> needs discussion</span>.
      </div>

      {/* Reviewer Input */}
      {!submitted ? (
        <div className="mt-6 flex items-center gap-4">
          <label className="text-[13px] font-medium text-foreground">Your name:</label>
          <input
            type="text"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
            placeholder="Enter your name"
            className="max-w-xs flex-1 border-b border-foreground/20 bg-transparent px-0 py-2 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:border-foreground/50 focus:outline-none"
          />
        </div>
      ) : (
        <div className="mt-6 rounded border border-green-600/30 bg-green-50 px-5 py-4">
          <p className="text-[13px] font-medium text-green-800">
            Thank you, {reviewerName}. Your votes have been recorded.
          </p>
        </div>
      )}

      {/* Feedback Items */}
      <div className="mt-8">
        {feedbackItems.map((item, i) => (
          <div key={item.id} className={cn("py-6", i > 0 && "border-t border-border")}>
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.section}
                  </span>
                  <span className="text-[11px] text-muted-foreground">via {item.source}</span>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-foreground">{item.feedback}</p>
                <div className="mt-3 border-l-2 border-primary/30 bg-primary/5 py-2 pl-4 pr-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary/60">
                    Proposed Approach
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-foreground/80">{item.approach}</p>
                </div>
              </div>

              {/* Voting */}
              <div className="flex shrink-0 items-center gap-1">
                <VoteButton
                  icon={<ThumbsUp className="h-4 w-4" />}
                  count={countByVote(item.id, "up")}
                  voters={votersByVote(item.id, "up")}
                  active={votes[item.id] === "up"}
                  onClick={() => handleVote(item.id, "up")}
                  disabled={submitted}
                  variant="up"
                />
                <VoteButton
                  icon={<ThumbsDown className="h-4 w-4" />}
                  count={countByVote(item.id, "down")}
                  voters={votersByVote(item.id, "down")}
                  active={votes[item.id] === "down"}
                  onClick={() => handleVote(item.id, "down")}
                  disabled={submitted}
                  variant="down"
                />
                <VoteButton
                  icon={<HelpCircle className="h-4 w-4" />}
                  count={countByVote(item.id, "question")}
                  voters={votersByVote(item.id, "question")}
                  active={votes[item.id] === "question"}
                  onClick={() => handleVote(item.id, "question")}
                  disabled={submitted}
                  variant="question"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submit */}
      {!submitted && (
        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
          <p className="text-[12px] text-muted-foreground">
            {Object.keys(votes).length} of {feedbackItems.length} items voted
          </p>
          <button
            onClick={handleSubmit}
            disabled={!reviewerName.trim() || Object.keys(votes).length === 0 || submitting}
            className="bg-foreground px-6 py-2.5 text-[13px] font-semibold text-background transition-colors hover:bg-foreground/90 disabled:opacity-30"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      )}

      {/* Consensus */}
      {totalReviewers > 0 && (
        <div className="mt-8 border-t-[3px] border-foreground pt-6">
          <h3 className="font-serif text-lg font-bold text-foreground">Consensus Status</h3>
          <p className="mt-2 text-[14px] text-muted-foreground">
            {itemsWithMajorityUp} of {feedbackItems.length} items have majority approval.
            {itemsWithMajorityUp === feedbackItems.length && (
              <span className="ml-2 font-semibold text-green-700">Ready to proceed to prototype.</span>
            )}
          </p>
        </div>
      )}
    </div>
  )
}

function VoteButton({
  icon,
  count,
  voters,
  active,
  onClick,
  disabled,
  variant,
}: {
  icon: React.ReactNode
  count: number
  voters: string[]
  active: boolean
  onClick: () => void
  disabled: boolean
  variant: "up" | "down" | "question"
}) {
  const colors = {
    up: active ? "bg-green-100 border-green-500 text-green-700" : "hover:bg-green-50 hover:border-green-300",
    down: active ? "bg-red-100 border-red-500 text-red-700" : "hover:bg-red-50 hover:border-red-300",
    question: active ? "bg-amber-100 border-amber-500 text-amber-700" : "hover:bg-amber-50 hover:border-amber-300",
  }

  return (
    <div className="group relative">
      <button
        onClick={onClick}
        disabled={disabled}
        className={cn(
          "flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-[12px] transition-colors",
          "border-border text-muted-foreground",
          colors[variant],
          disabled && !active && "cursor-default opacity-50"
        )}
      >
        {icon}
        {count > 0 && <span className="font-medium">{count}</span>}
      </button>
      {voters.length > 0 && (
        <div className="absolute right-0 top-full z-10 mt-1 hidden min-w-max rounded border border-border bg-card px-2 py-1 text-[11px] text-muted-foreground shadow-sm group-hover:block">
          {voters.join(", ")}
        </div>
      )}
    </div>
  )
}
