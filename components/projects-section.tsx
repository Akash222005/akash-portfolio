"use client"

import { Github, FolderOpen } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const projects = [
  {
    title: "Aura Scents Website",
    description:
      "A modern responsive fragrance website with clean UI design, smooth layout and product-focused sections. Built using HTML, CSS and modern front-end styling.",
    tech: ["HTML", "CSS", "UI Design", "Responsive Web"],
    github: "https://github.com/Akash222005/aura-scents.git",
    color: "from-cyan-500/20 via-sky-500/10 to-blue-500/20",
    icon: "AS",
  },
  {
    title: "FarmPick ES Website",
    description:
      "An organic grocery web platform showcasing farm products with structured layout and responsive design. Focused on front-end development and user-friendly interface.",
    tech: ["HTML", "CSS", "Bootstrap", "Web Design"],
    github: "https://github.com/Akash222005/farmpick-ES.git",
    color: "from-emerald-500/20 via-green-500/10 to-teal-500/20",
    icon: "FP",
  },
  {
    title: "TipAdvisor Website",
    description:
      "A modern web project showcasing structured UI layout and responsive front-end development with clean design approach.",
    tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    github: "https://github.com/Akash222005/Tipadvisor-.git",
    color: "from-amber-500/20 via-orange-500/10 to-yellow-500/20",
    icon: "TA",
  },
  {
    title: "ATM Automation System",
    description:
      "A Java application simulating real-world ATM operations including balance inquiry, deposits, withdrawals, and transaction history with secure PIN authentication.",
    tech: ["Java", "OOP", "CLI"],
    github: "https://github.com/jagadeeshwaranb-eng/Atm-Simulation.git",
    color: "from-rose-500/20 via-pink-500/10 to-red-500/20",
    icon: "AT",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive personal portfolio showcasing projects, skills, and contact information. Built with semantic HTML and modern CSS styling techniques.",
    tech: ["HTML", "CSS", "Responsive Design"],
    color: "from-violet-500/20 via-purple-500/10 to-indigo-500/20",
    icon: "PF",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-28 px-6">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="My Work"
          title="Featured Projects"
          subtitle="Real-world applications that showcase my technical expertise"
        />

        {/* Featured row: 2 new projects get full-width emphasis */}
        <div className="grid gap-6 md:grid-cols-2 mb-6">
          {projects.slice(0, 2).map((project, i) => (
            <AnimateOnScroll key={project.title} delay={i * 150}>
              <div className="group relative glass rounded-3xl overflow-hidden transition-all duration-500 h-full flex flex-col hover:shadow-[0_0_40px_rgba(6,182,212,0.12)] hover:border-primary/30 border border-border">
                {/* Gradient header with monogram */}
                <div
                  className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${project.color}`}
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-[0.04]" style={{
                    backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }} />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-background/30 backdrop-blur-sm ring-1 ring-foreground/10 transition-transform duration-500 group-hover:scale-110 group-hover:ring-primary/30">
                    <span className="text-2xl font-bold tracking-tight text-primary">
                      {project.icon}
                    </span>
                  </div>
                  {/* Featured badge */}
                  <span className="absolute top-4 right-4 rounded-full bg-primary/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary ring-1 ring-primary/20 backdrop-blur-sm">
                    Featured
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/60 ring-1 ring-border transition-all duration-300 hover:ring-primary/40 hover:bg-primary/10 hover:shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                      >
                        <Github size={16} className="text-muted-foreground transition-colors group-hover:text-primary" />
                      </a>
                    )}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/10 transition-colors hover:bg-primary/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Remaining projects in 3-column grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {projects.slice(2).map((project, i) => (
            <AnimateOnScroll key={project.title} delay={(i + 2) * 120}>
              <div className="group relative glass rounded-2xl overflow-hidden transition-all duration-500 h-full flex flex-col hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:border-primary/25 border border-border">
                {/* Gradient header with monogram */}
                <div
                  className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${project.color}`}
                >
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-background/30 backdrop-blur-sm ring-1 ring-foreground/10 transition-transform duration-500 group-hover:scale-110 group-hover:ring-primary/30">
                    <span className="text-lg font-bold tracking-tight text-primary">
                      {project.icon}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/60 ring-1 ring-border transition-all duration-300 hover:ring-primary/40 hover:bg-primary/10"
                      >
                        <Github size={14} className="text-muted-foreground" />
                      </a>
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/40 ring-1 ring-border">
                        <FolderOpen size={14} className="text-muted-foreground/50" />
                      </div>
                    )}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary ring-1 ring-primary/10"
                      >
                        {t}
                      </span>
                    ))}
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
