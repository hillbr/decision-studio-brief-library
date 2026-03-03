"use client"

import { useState, useCallback, useEffect } from "react"
import { cn } from "@/lib/utils"
import { CommentsProvider } from "./comments-context"
import { ContextPage } from "./context-page"
import { CoverPage } from "./cover-page"
import { SituationSection } from "./situation-section"
import { ProblemsSection } from "./problems-section"
import { PersonasSection } from "./personas-section"
import { StoryboardsSection } from "./storyboards-section"
import { JourneySection } from "./journey-section"
import { PlatformSection } from "./platform-section"
import { ConstraintsSection } from "./constraints-section"
import { VisionSection } from "./vision-section"
import { NextStepsSection } from "./next-steps-section"
import { EyAlignmentSection } from "./ey-alignment-section"
import { FeedbackSection } from "./feedback-section"

const pages = [
  { id: "cover", label: "Cover", component: CoverPage },
  { id: "context", label: "Context", component: ContextPage },
  { id: "situation", label: "Situation", component: SituationSection },
  { id: "problems", label: "Framing", component: ProblemsSection },
  { id: "personas", label: "Personas", component: PersonasSection },
  { id: "storyboards", label: "Storyboards", component: StoryboardsSection },
  { id: "journey", label: "Lifecycle", component: JourneySection },
  { id: "platform", label: "Platform", component: PlatformSection },
  { id: "constraints", label: "Constraints", component: ConstraintsSection },
  { id: "vision", label: "Vision", component: VisionSection },
  { id: "next-steps", label: "Next Steps", component: NextStepsSection },
  { id: "ey-alignment", label: "EY Report", component: EyAlignmentSection },
  { id: "feedback", label: "Feedback", component: FeedbackSection, separated: true },
]

export function BriefShell() {
  const [currentPage, setCurrentPage] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const goTo = useCallback((index: number) => {
    setCurrentPage(index)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const goPrev = useCallback(() => {
    if (currentPage > 0) goTo(currentPage - 1)
  }, [currentPage, goTo])

  const goNext = useCallback(() => {
    if (currentPage < pages.length - 1) goTo(currentPage + 1)
  }, [currentPage, goTo])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault()
        goNext()
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [goNext, goPrev])

  const current = pages[currentPage]
  const CurrentComponent = current.component
  const prevLabel = currentPage > 0 ? pages[currentPage - 1].label : null
  const nextLabel = currentPage < pages.length - 1 ? pages[currentPage + 1].label : null

  return (
    <CommentsProvider>
      <div className="flex min-h-screen bg-background">
        {/* Left Sidebar */}
        <aside
          className={cn(
            "fixed left-0 top-0 z-40 flex h-screen w-56 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-200",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* LMI Branding */}
          <div className="px-6 pb-5 pt-8">
            <p className="font-serif text-[11px] font-semibold uppercase tracking-[0.25em] text-sidebar-foreground/50">
              LMI
            </p>
            <p className="mt-0.5 font-serif text-lg font-bold tracking-tight text-sidebar-foreground">
              Decision Studio
            </p>
            <div className="mt-3 h-px w-8 bg-sidebar-foreground/30" />
          </div>

          {/* Section List */}
          <nav className="flex-1 overflow-y-auto px-3 py-1" aria-label="Brief sections">
            {pages.map((page, i) => (
              <div key={page.id}>
                {(page as { separated?: boolean }).separated && (
                  <div className="mx-3 my-3 h-px bg-sidebar-border" />
                )}
                <button
                  onClick={() => goTo(i)}
                  className={cn(
                    "flex w-full items-baseline gap-3 rounded px-3 py-2 text-left transition-colors",
                    i === currentPage
                      ? "bg-sidebar-accent"
                      : "hover:bg-sidebar-accent/50"
                  )}
                >
                  <span
                    className={cn(
                      "w-5 shrink-0 text-right font-mono text-[10px] tabular-nums",
                      i === currentPage
                        ? "font-bold text-sidebar-foreground"
                        : "text-sidebar-foreground/35"
                    )}
                  >
                    {(page as { separated?: boolean }).separated ? "" : String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "text-[13px] leading-tight",
                      i === currentPage
                        ? "font-semibold text-sidebar-foreground"
                        : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
                    )}
                  >
                    {page.label}
                  </span>
                </button>
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-sidebar-border px-6 py-4">
            <p className="font-mono text-[10px] tabular-nums text-sidebar-foreground/35">
              {currentPage + 1} of {pages.length}
            </p>
          </div>
        </aside>

        {/* Mobile toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={cn(
            "fixed top-4 z-50 rounded-r bg-sidebar px-2 py-2 shadow-sm transition-all md:hidden",
            sidebarOpen ? "left-56" : "left-0"
          )}
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          <svg className="h-4 w-4 text-sidebar-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            {sidebarOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            )}
          </svg>
        </button>

        {/* Main Content */}
        <main
          className={cn(
            "flex min-h-screen flex-1 flex-col transition-all duration-200",
            sidebarOpen ? "ml-56" : "ml-0"
          )}
        >
          <div className="flex-1 overflow-y-auto">
            <CurrentComponent />
          </div>

          {/* Bottom Nav */}
          <div className="sticky bottom-0 border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-8 py-3 md:px-16">
              <button
                onClick={goPrev}
                disabled={currentPage === 0}
                className={cn(
                  "group flex items-center gap-2 text-[13px] transition-colors",
                  currentPage === 0
                    ? "text-muted-foreground/30"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                {prevLabel || "Previous"}
              </button>

              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50">
                {current.label}
              </span>

              <button
                onClick={goNext}
                disabled={currentPage === pages.length - 1}
                className={cn(
                  "group flex items-center gap-2 text-[13px] font-medium transition-colors",
                  currentPage === pages.length - 1
                    ? "text-muted-foreground/30"
                    : "text-foreground hover:text-accent"
                )}
              >
                {nextLabel || "Next"}
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </main>
      </div>
    </CommentsProvider>
  )
}
