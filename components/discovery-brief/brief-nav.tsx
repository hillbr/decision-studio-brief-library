"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

const sections = [
  { id: "situation", label: "Situation" },
  { id: "problems", label: "Framing" },
  { id: "personas", label: "Personas" },
  { id: "storyboards", label: "Storyboards" },
  { id: "journey", label: "Lifecycle" },
  { id: "platform", label: "Platform" },
  { id: "constraints", label: "Constraints" },
  { id: "vision", label: "Vision" },
  { id: "next-steps", label: "Next Steps" },
  { id: "ey-alignment", label: "EY Report" },
]

export function BriefNav() {
  const [active, setActive] = useState("situation")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-wrap items-center gap-1 py-3">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
              }}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                active === id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
              )}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
