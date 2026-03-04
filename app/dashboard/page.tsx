"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"

interface Brief {
  title: string
  client: string
  date: string
  status: "Draft" | "Review" | "Final"
  briefId: string
  passcode: string
  openBriefHref: string
  prototypeLink?: string
}

const briefs: Brief[] = [
  {
    title: "OSD SMART Scholar Connect",
    client: "DoD SMART Program",
    date: "2026-02",
    status: "Review",
    briefId: "osd-smart-4f2c1a",
    passcode: "2406",
    openBriefHref: "/b/osd-smart-4f2c1a",
  },
]

function getStatusColor(status: Brief["status"]) {
  switch (status) {
    case "Draft":
      return "bg-muted text-muted-foreground"
    case "Review":
      return "bg-accent/20 text-accent border-accent/30"
    case "Final":
      return "bg-primary text-primary-foreground"
    default:
      return "bg-secondary text-secondary-foreground"
  }
}

function formatDate(dateStr: string) {
  const [year, month] = dateStr.split("-")
  const date = new Date(parseInt(year), parseInt(month) - 1)
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" })
}

async function copyToClipboard(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(`${label} copied`)
  } catch {
    toast.error("Failed to copy")
  }
}

function BriefCard({ brief }: { brief: Brief }) {
  const shareUrl = typeof window !== "undefined" 
    ? `${window.location.origin}${brief.openBriefHref}`
    : brief.openBriefHref

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <CardTitle className="text-lg font-semibold tracking-tight">
              {brief.title}
            </CardTitle>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span>{brief.client}</span>
              <span className="text-border">•</span>
              <span className="font-mono text-xs">{formatDate(brief.date)}</span>
            </div>
          </div>
          <Badge 
            variant="outline" 
            className={cn("shrink-0", getStatusColor(brief.status))}
          >
            {brief.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild size="sm">
            <Link href={brief.openBriefHref}>
              <svg 
                className="h-4 w-4" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={1.5}
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" 
                />
              </svg>
              Open Brief
            </Link>
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => copyToClipboard(shareUrl, "Share link")}
          >
            <svg 
              className="h-4 w-4" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={1.5}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" 
              />
            </svg>
            Copy Share Link
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => copyToClipboard(brief.passcode, "Passcode")}
          >
            <svg 
              className="h-4 w-4" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={1.5}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" 
              />
            </svg>
            Copy Passcode
          </Button>
          {brief.prototypeLink && (
            <Button variant="ghost" size="sm" asChild>
              <a 
                href={brief.prototypeLink} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <svg 
                  className="h-4 w-4" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor" 
                  strokeWidth={1.5}
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" 
                  />
                </svg>
                Prototype
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  return (
    <>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-8 md:px-8">
            <div className="flex items-end gap-4">
              <div>
                <p className="font-serif text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground/50">
                  LMI
                </p>
                <h1 className="mt-0.5 font-serif text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  Decision Studio
                </h1>
              </div>
              <div className="ml-auto">
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60">
                  Briefs Dashboard
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto max-w-5xl px-6 py-8 md:px-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground">Your Briefs</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage and share your discovery briefs
            </p>
          </div>

          <div className="grid gap-4">
            {briefs.map((brief) => (
              <BriefCard key={brief.briefId} brief={brief} />
            ))}
          </div>

          {briefs.length === 0 && (
            <div className="rounded-lg border border-dashed border-border bg-muted/30 px-6 py-12 text-center">
              <p className="text-sm text-muted-foreground">No briefs yet</p>
            </div>
          )}
        </main>
      </div>
      <Toaster position="bottom-center" />
    </>
  )
}
