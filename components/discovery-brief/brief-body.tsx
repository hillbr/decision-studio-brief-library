"use client"

import { CommentsProvider } from "./comments-context"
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

function Divider() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <hr className="border-border" />
    </div>
  )
}

export function BriefBody() {
  return (
    <CommentsProvider>
      <main>
        <SituationSection />
        <Divider />
        <ProblemsSection />
        <Divider />
        <PersonasSection />
        <Divider />
        <StoryboardsSection />
        <Divider />
        <JourneySection />
        <Divider />
        <PlatformSection />
        <Divider />
        <ConstraintsSection />
        <Divider />
        <VisionSection />
        <Divider />
        <NextStepsSection />
        <Divider />
        <EyAlignmentSection />
      </main>
    </CommentsProvider>
  )
}
