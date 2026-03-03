import { Section } from "./section"

const constraints = [
  {
    title: "No Open Communication",
    description: "Structured introductions only. No messaging, threads, comments, or content hosting. Contact happens out-of-band through opted-in channels. This neutralizes the moderation risk that killed previous proposals.",
  },
  {
    title: "ServiceNow Compatibility",
    description: "SIMS runs on ServiceNow (MariaDB backend). The solution must integrate within this environment or provide a seamless handoff. Technical compatibility is a gating question for production.",
  },
  {
    title: "Data Sensitivity",
    description: "Scholar PII, clearance status, and facility assignments are sensitive. Prototype uses synthetic data only. Production must comply with DoD data handling requirements.",
  },
  {
    title: "Timeline and Budget",
    description: "$750K must be obligated by July 2026. This funds a working prototype and technical feasibility assessment, not a production deployment. The prototype must demonstrate enough value to justify a production mandate at recompete.",
  },
]

const risks = [
  {
    severity: "High",
    title: "Fourth-Time Pitch Fatigue",
    description: "This concept has been pitched three times before (EVP, Talent Ignite). Each time it was positioned as a nice-to-have and presented via slides.",
    mitigation: "Lead with a working prototype. Anchor to EY findings (see Section 09). Position as operational efficiency, not a community feature.",
  },
  {
    severity: "High",
    title: "No Executive Champion",
    description: "No fired-up executive sponsor currently. The environment is focused on operational efficiency, not enhanced services. This concept has failed three times before precisely because it was seen as a nice-to-have without a champion pushing it through.",
    mitigation: "The prototype demo must be designed to create the executive moment. The new deputy director's AI interest is a potential opening. See 'Champion Development' in Section 08.",
  },
  {
    severity: "Medium",
    title: "ServiceNow Integration Uncertainty",
    description: "Unclear whether a Python-based matching engine or custom frontend can deploy within the ServiceNow environment.",
    mitigation: "Technical assessment by dev team is an immediate next step. Fallback architectures (standalone, API-backend) are documented.",
  },
]

export function ConstraintsSection() {
  return (
    <Section
      id="constraints"
      number="07"
      title="Constraints and Risks"
      subtitle="Hard design constraints and key risks with mitigations"
    >
      <div className="grid gap-12 md:grid-cols-2">
        {/* Constraints */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
            Design Constraints
          </h3>
          <div className="mt-4 flex flex-col gap-0">
            {constraints.map((c, i) => (
              <div key={i} className="border-b border-border/60 py-5 first:pt-0 last:border-b-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[10px] text-muted-foreground/50">C{i + 1}</span>
                  <h4 className="font-serif text-[15px] font-bold text-foreground">{c.title}</h4>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Risks */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
            Key Risks
          </h3>
          <div className="mt-4 flex flex-col gap-0">
            {risks.map((r, i) => (
              <div key={i} className="border-b border-border/60 py-5 first:pt-0 last:border-b-0">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-serif text-[15px] font-bold text-foreground">{r.title}</h4>
                  <span
                    className={`shrink-0 font-mono text-[10px] uppercase ${
                      r.severity === "High"
                        ? "text-destructive"
                        : "text-muted-foreground"
                    }`}
                  >
                    {r.severity}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {r.description}
                </p>
                <div className="mt-3 border-l-2 border-border py-1 pl-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">
                    Mitigation
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {r.mitigation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
