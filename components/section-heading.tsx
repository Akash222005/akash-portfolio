"use client"

import { useRef, useEffect, useState } from "react"

interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
}

export function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`mb-12 text-center transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <span className="font-mono text-xs font-medium tracking-widest text-primary uppercase">
        {label}
      </span>
      <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground text-pretty">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-primary" />
    </div>
  )
}
