"use client"

import { BadgeCheck, Cloud, Shield, Code, Database, Layers } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const certifications = [
  {
    title: "Salesforce Developer Superset",
    issuer: "Salesforce",
    icon: Cloud,
  },
  {
    title: "Full Stack Development Workshop",
    issuer: "Workshop Certificate",
    icon: Layers,
  },
  {
    title: "DotNet Full Stack Course",
    issuer: "Wipro",
    icon: Code,
  },
  {
    title: "Google Cloud Skills Boost - Data Analytics",
    issuer: "Google Cloud",
    icon: Database,
  },
  {
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    icon: Shield,
  },
  {
    title: "Google Cloud Engineer Certification",
    issuer: "Google Cloud",
    icon: Cloud,
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Achievements"
          title="Certifications"
          subtitle="Professional certifications and courses that validate my skills"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <AnimateOnScroll key={cert.title} delay={i * 80}>
              <div className="group glass rounded-xl p-5 glass-hover transition-all duration-300 h-full">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <cert.icon size={18} className="text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-foreground leading-snug">
                      {cert.title}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <BadgeCheck size={12} className="shrink-0 text-primary" />
                      {cert.issuer}
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
