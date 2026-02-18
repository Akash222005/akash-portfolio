"use client"

import { Code2, Terminal, Wrench } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const skillCategories = [
  {
    title: "Web Technologies",
    icon: Code2,
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "Bootstrap", level: 80 },
      { name: "JavaScript", level: 65 },
    ],
  },
  {
    title: "Programming",
    icon: Terminal,
    skills: [
      { name: "Python", level: 75 },
      { name: "Java (Basic)", level: 50 },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git", level: 70 },
      { name: "GitHub", level: 75 },
      { name: "Canva", level: 80 },
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="My Skills"
          title="Technologies I Work With"
          subtitle="Always learning and expanding my technical toolkit"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillCategories.map((category, i) => (
            <AnimateOnScroll key={category.title} delay={i * 100}>
              <div className="glass rounded-2xl p-6 glass-hover transition-all duration-300 h-full">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <category.icon size={20} className="text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm text-foreground">{name}</span>
        <span className="font-mono text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary/80">
        <div
          className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}
