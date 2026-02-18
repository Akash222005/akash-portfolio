"use client"

import { useEffect, useState } from "react"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

const roles = ["CSE Fresher", "Web Developer", "Python Enthusiast", "Tech Learner"]

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    const speed = isDeleting ? 40 : 80

    if (!isDeleting && displayed === current) {
      const pause = setTimeout(() => setIsDeleting(true), 1800)
      return () => clearTimeout(pause)
    }
    if (isDeleting && displayed === "") {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
      return
    }

    const timer = setTimeout(() => {
      setDisplayed(
        isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1)
      )
    }, speed)
    return () => clearTimeout(timer)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="animate-fade-in-up mb-4">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs font-medium tracking-widest text-primary uppercase">
            Welcome to my portfolio
          </span>
        </div>

        <h1
          className="animate-fade-in-up text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.15s" }}
        >
          {"Hi, I'm "}
          <span className="text-primary">Akash N</span>
        </h1>

        <div
          className="animate-fade-in-up mt-4 flex items-center justify-center gap-2 font-mono text-lg text-muted-foreground sm:text-xl"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="text-primary">{">"}</span>
          <span>{displayed}</span>
          <span className="inline-block w-0.5 h-5 bg-primary animate-pulse" />
        </div>

        <p
          className="animate-fade-in-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={{ animationDelay: "0.45s" }}
        >
          Motivated Computer Science and Engineering fresher with skills in HTML,
          CSS, Bootstrap and Python. Passionate about building modern web
          experiences.
        </p>

        <div
          className="animate-fade-in-up mt-8 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:scale-105"
          >
            <Mail size={16} />
            Get In Touch
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-all hover:border-primary/40 hover:scale-105"
          >
            View Projects
          </a>
        </div>

        <div
          className="animate-fade-in-up mt-8 flex items-center justify-center gap-5"
          style={{ animationDelay: "0.75s" }}
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:akashakash50022@gmail.com"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>

        <div className="mt-16 animate-float">
          <a href="#about" aria-label="Scroll to about section">
            <ArrowDown size={20} className="mx-auto text-muted-foreground" />
          </a>
        </div>
      </div>
    </section>
  )
}
