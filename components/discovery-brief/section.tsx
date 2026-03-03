"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { useComments } from "./comments-context"

interface SectionProps {
  id: string
  number: string
  title: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export function Section({ id, number, title, subtitle, children, className }: SectionProps) {
  const {
    getCommentsForSection,
    addComment,
    resolveComment,
    deleteComment,
    commentingSection,
    setCommentingSection,
    isLoading,
  } = useComments()

  const sectionComments = getCommentsForSection(id)
  const unresolvedCount = sectionComments.filter((c) => !c.resolved).length
  const isCommenting = commentingSection === id

  const [author, setAuthor] = useState("")
  const [text, setText] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isCommenting && panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [isCommenting])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!author.trim() || !text.trim() || submitting) return
    setSubmitting(true)
    try {
      await addComment(id, author.trim(), text.trim())
      setText("")
    } finally {
      setSubmitting(false)
    }
  }

  function formatTime(iso: string) {
    const d = new Date(iso)
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }) + " at " + d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    })
  }

  return (
    <section id={id} className={cn("py-10 md:py-14", className)}>
      <div className="mx-auto max-w-5xl px-8 md:px-16">
        {/* Section Header */}
        <div className="mb-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
            Section {number}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{subtitle}</p>
          )}
          <div className="mt-4 h-[2px] w-12 bg-foreground" />
        </div>

        {/* Content */}
        {children}

        {/* Comment Toggle at Bottom */}
        <div className="mt-14 border-t border-border pt-6">
          <button
            onClick={() => setCommentingSection(isCommenting ? null : id)}
            className={cn(
              "flex items-center gap-2 text-[13px] transition-colors",
              isCommenting
                ? "font-semibold text-foreground"
                : unresolvedCount > 0
                  ? "font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
            )}
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
            </svg>
            {unresolvedCount > 0
              ? `${unresolvedCount} comment${unresolvedCount > 1 ? "s" : ""}`
              : isCommenting
                ? "Hide feedback"
                : "Leave feedback on this section"
            }
          </button>
        </div>

        {/* Comments Panel */}
        {isCommenting && (
          <div
            ref={panelRef}
            className="mt-6 border-t-[3px] border-foreground bg-secondary/60 px-6 py-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-foreground">
                Feedback
              </h3>
              <button
                onClick={() => setCommentingSection(null)}
                className="text-[11px] text-muted-foreground hover:text-foreground"
              >
                Close
              </button>
            </div>

            {isLoading && sectionComments.length === 0 && (
              <p className="mt-4 text-xs text-muted-foreground">Loading...</p>
            )}

            {sectionComments.length > 0 && (
              <div className="mt-5 flex flex-col gap-4">
                {sectionComments.map((c) => (
                  <div
                    key={c.id}
                    className={cn(
                      "border-l-2 py-1 pl-4",
                      c.resolved
                        ? "border-border opacity-50"
                        : "border-foreground/30"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-bold text-foreground">{c.author}</span>
                        <span className="text-[11px] text-muted-foreground">
                          {formatTime(c.created_at)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => resolveComment(c.id)}
                          className={cn(
                            "text-[11px] transition-colors",
                            c.resolved
                              ? "font-semibold text-foreground/60"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {c.resolved ? "Resolved" : "Resolve"}
                        </button>
                        <button
                          onClick={() => deleteComment(c.id)}
                          className="text-[11px] text-muted-foreground/50 hover:text-foreground"
                          aria-label="Delete comment"
                        >
                          &#x2715;
                        </button>
                      </div>
                    </div>
                    <p
                      className={cn(
                        "mt-1.5 text-[13px] leading-relaxed",
                        c.resolved ? "text-muted-foreground/50 line-through" : "text-foreground/80"
                      )}
                    >
                      {c.text}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {!isLoading && sectionComments.length === 0 && (
              <p className="mt-4 text-[13px] text-muted-foreground">
                No feedback yet. Be the first to share your thoughts.
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-6 border-t border-border pt-5">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name"
                  className="w-28 shrink-0 border-b border-foreground/20 bg-transparent px-0 py-2 text-[13px] text-foreground placeholder:text-muted-foreground/50 focus:border-foreground/50 focus:outline-none"
                />
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Share feedback on this section..."
                  className="flex-1 border-b border-foreground/20 bg-transparent px-0 py-2 text-[13px] text-foreground placeholder:text-muted-foreground/50 focus:border-foreground/50 focus:outline-none"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-[10px] text-muted-foreground">
                  Visible to all reviewers
                </p>
                <button
                  type="submit"
                  disabled={!author.trim() || !text.trim() || submitting}
                  className="bg-foreground px-4 py-1.5 text-[11px] font-bold text-background transition-colors hover:bg-foreground/85 disabled:opacity-30"
                >
                  {submitting ? "Posting..." : "Post"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  )
}
