"use client"

import { GraduationCap, Award, MapPin, User, Briefcase, Target } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const education = [
  {
    degree: "B.E Computer Science & Engineering",
    institution: "Mailam Engineering College",
    year: "2022 - 2026",
    score: "CGPA 8.05",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Tamil Nadu State Board",
    year: "Completed",
    score: "75%",
  },
  {
    degree: "Secondary School Certificate (SSLC)",
    institution: "Tamil Nadu State Board",
    year: "Completed",
    score: "73%",
  },
]

const highlights = [
  { icon: Briefcase, label: "Focus", value: "Web Development" },
  { icon: Target, label: "Goal", value: "Full-Stack Developer" },
  { icon: MapPin, label: "Location", value: "Tamil Nadu, India" },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-6">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="About Me"
          title="Professional Summary"
          subtitle="Driven by curiosity, powered by code"
        />

        {/* Professional Summary Card */}
        <AnimateOnScroll>
          <div className="glass rounded-3xl p-10 md:p-12 glass-hover transition-all duration-500 mb-10 animate-pulse-glow">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                <User size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  {'About Me \u2013 Professional Summary'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Computer Science & Engineering Student
                </p>
              </div>
            </div>

            <p className="text-base leading-8 text-muted-foreground md:text-lg md:leading-9">
              I am a motivated <strong className="text-foreground font-semibold">Computer Science and Engineering</strong> student
              with a strong interest in <strong className="text-foreground font-semibold">web development</strong> and modern technologies.
              I have hands-on experience in{" "}
              <strong className="text-primary font-semibold">HTML, CSS, Bootstrap, JavaScript</strong> and{" "}
              <strong className="text-primary font-semibold">Python</strong>, and I enjoy building clean, responsive and
              user-friendly applications. I am passionate about{" "}
              <strong className="text-foreground font-semibold">continuous learning</strong>,{" "}
              <strong className="text-foreground font-semibold">problem solving</strong> and creating impactful digital experiences.
            </p>

            {/* Highlight badges */}
            <div className="mt-8 flex flex-wrap gap-3">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-full bg-secondary/60 px-4 py-2 ring-1 ring-border transition-colors hover:ring-primary/30"
                >
                  <item.icon size={14} className="text-primary" />
                  <span className="text-xs font-medium text-muted-foreground">{item.label}:</span>
                  <span className="text-xs font-semibold text-foreground">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { value: "8.05", label: "CGPA" },
                { value: "6+", label: "Certifications" },
                { value: "5+", label: "Projects" },
                { value: "2026", label: "Graduating" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-secondary/40 p-4 text-center ring-1 ring-border transition-all hover:ring-primary/30 hover:bg-secondary/60"
                >
                  <p className="text-2xl font-bold tracking-tight text-primary">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>

        {/* Education Card */}
        <AnimateOnScroll delay={200}>
          <div className="glass rounded-3xl p-10 md:p-12 glass-hover transition-all duration-500">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                <GraduationCap size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">Education</h3>
                <p className="text-sm text-muted-foreground">Academic Background</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="group relative rounded-2xl bg-secondary/30 p-6 ring-1 ring-border transition-all duration-300 hover:ring-primary/30 hover:bg-secondary/50"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary ring-1 ring-primary/20">
                      {i + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      <Award size={10} />
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="font-semibold text-foreground text-sm leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-xs text-muted-foreground">{edu.institution}</p>
                  <p className="mt-2 text-xs font-medium text-muted-foreground/70">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
