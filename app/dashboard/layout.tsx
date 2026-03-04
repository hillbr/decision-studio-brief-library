import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Briefs Dashboard | LMI Decision Studio",
  description: "Manage and share your LMI Decision Studio discovery briefs.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
