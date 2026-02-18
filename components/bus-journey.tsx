"use client"

import { useEffect, useState, useCallback } from "react"

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
]

function BusIcon({ wheelRotation }: { wheelRotation: number }) {
  return (
    <svg
      width="56"
      height="28"
      viewBox="0 0 56 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]"
    >
      {/* Bus body */}
      <rect x="4" y="4" width="48" height="16" rx="4" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.2" />
      {/* Windows */}
      <rect x="10" y="7" width="7" height="6" rx="1.5" fill="rgba(6,182,212,0.2)" stroke="#06b6d4" strokeWidth="0.6" />
      <rect x="20" y="7" width="7" height="6" rx="1.5" fill="rgba(6,182,212,0.2)" stroke="#06b6d4" strokeWidth="0.6" />
      <rect x="30" y="7" width="7" height="6" rx="1.5" fill="rgba(6,182,212,0.2)" stroke="#06b6d4" strokeWidth="0.6" />
      {/* Front windshield */}
      <rect x="40" y="6" width="9" height="8" rx="2" fill="rgba(6,182,212,0.15)" stroke="#06b6d4" strokeWidth="0.8" />
      {/* Headlight */}
      <circle cx="51" cy="14" r="1.5" fill="#06b6d4">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
      </circle>
      {/* Code symbol on bus */}
      <text x="14" y="18" fontSize="5" fill="#06b6d4" fontFamily="monospace" opacity="0.7">{"</>"}</text>
      {/* Wheels */}
      <g transform={`rotate(${wheelRotation}, 16, 22)`}>
        <circle cx="16" cy="22" r="4" fill="#1e293b" stroke="#06b6d4" strokeWidth="1" />
        <line x1="16" y1="18.5" x2="16" y2="25.5" stroke="#06b6d4" strokeWidth="0.5" opacity="0.5" />
        <line x1="12.5" y1="22" x2="19.5" y2="22" stroke="#06b6d4" strokeWidth="0.5" opacity="0.5" />
      </g>
      <g transform={`rotate(${wheelRotation}, 40, 22)`}>
        <circle cx="40" cy="22" r="4" fill="#1e293b" stroke="#06b6d4" strokeWidth="1" />
        <line x1="40" y1="18.5" x2="40" y2="25.5" stroke="#06b6d4" strokeWidth="0.5" opacity="0.5" />
        <line x1="36.5" y1="22" x2="43.5" y2="22" stroke="#06b6d4" strokeWidth="0.5" opacity="0.5" />
      </g>
    </svg>
  )
}

export function BusJourney() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [wheelRotation, setWheelRotation] = useState(0)
  const [activeStop, setActiveStop] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0

    setScrollProgress(progress)
    setWheelRotation(scrollTop * 0.8)

    // Show the bus after scrolling a bit
    setIsVisible(scrollTop > 100)

    // Determine active bus stop
    let currentStop: string | null = null
    for (let i = SECTIONS.length - 1; i >= 0; i--) {
      const el = document.getElementById(SECTIONS[i].id)
      if (el) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= window.innerHeight * 0.6) {
          currentStop = SECTIONS[i].id
          break
        }
      }
    }
    setActiveStop(currentStop)
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  // Bus position: moves from 4% to 90% of viewport width
  const busLeft = 4 + scrollProgress * 86

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 pointer-events-none transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Glowing road */}
      <div className="absolute bottom-8 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-[7px] left-0 right-0 h-[4px]">
        <div
          className="h-full bg-gradient-to-r from-primary/40 to-primary/5 transition-all duration-100"
          style={{ width: `${busLeft + 2}%` }}
        />
      </div>

      {/* Dashed road line */}
      <div className="absolute bottom-[9px] left-0 right-0 flex items-center justify-between px-8">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="h-[1px] w-3 bg-muted-foreground/10" />
        ))}
      </div>

      {/* Bus stop indicators */}
      <div className="absolute bottom-4 left-0 right-0">
        {SECTIONS.map((section, i) => {
          const stopPosition = (i / (SECTIONS.length - 1)) * 86 + 4
          const isActive = activeStop === section.id
          const isPassed = busLeft >= stopPosition - 2

          return (
            <div
              key={section.id}
              className="absolute -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${stopPosition}%` }}
            >
              {/* Stop label */}
              <span
                className={`mb-2 text-[9px] font-mono font-medium tracking-wider uppercase transition-all duration-500 hidden sm:block ${
                  isActive
                    ? "text-primary opacity-100 scale-110"
                    : isPassed
                      ? "text-muted-foreground/60 opacity-100"
                      : "text-muted-foreground/30 opacity-100"
                }`}
              >
                {section.label}
              </span>

              {/* Stop dot */}
              <div className="relative">
                <div
                  className={`h-2.5 w-2.5 rounded-full border transition-all duration-500 ${
                    isActive
                      ? "bg-primary border-primary scale-125"
                      : isPassed
                        ? "bg-primary/40 border-primary/40"
                        : "bg-muted/50 border-muted-foreground/20"
                  }`}
                />
                {/* Glow ring on active */}
                {isActive && (
                  <div className="absolute inset-0 -m-1.5 rounded-full border border-primary/30 bus-stop-pulse" />
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Bus */}
      <div
        className="absolute bottom-[12px] transition-[left] duration-100 ease-out"
        style={{ left: `${busLeft}%`, transform: "translateX(-50%)" }}
      >
        {/* Trail glow behind bus */}
        <div
          className="absolute top-1/2 right-full -translate-y-1/2 h-3 w-16 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, rgba(6,182,212,0.2), transparent)",
          }}
        />
        <BusIcon wheelRotation={wheelRotation} />
      </div>

      {/* Bottom gradient fade into background */}
      <div className="h-2 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}
