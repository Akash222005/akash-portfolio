"use client"

import { Mail, Phone, MapPin, Send } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7598354889",
    href: "tel:+917598354889",
  },
  {
    icon: Mail,
    label: "Email",
    value: "akashakash50022@gmail.com",
    href: "mailto:akashakash50022@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tamil Nadu, India",
    href: null,
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Get In Touch"
          title="Contact Me"
          subtitle="Feel free to reach out for collaborations or just a friendly chat"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {/* Contact info cards */}
          <AnimateOnScroll>
            <div className="space-y-4">
              {contactInfo.map((item) => {
                const Wrapper = item.href ? "a" : "div"
                const wrapperProps = item.href
                  ? { href: item.href, target: "_blank" as const, rel: "noopener noreferrer" }
                  : {}
                return (
                  <Wrapper
                    key={item.label}
                    {...wrapperProps}
                    className="group glass flex items-center gap-4 rounded-xl p-5 glass-hover transition-all duration-300 block"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <item.icon size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-foreground">
                        {item.value}
                      </p>
                    </div>
                  </Wrapper>
                )
              })}
            </div>
          </AnimateOnScroll>

          {/* Message form */}
          <AnimateOnScroll delay={150}>
            <form
              className="glass rounded-2xl p-8 glass-hover transition-all duration-300"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-medium tracking-wider text-muted-foreground uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium tracking-wider text-muted-foreground uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Your email"
                    className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-medium tracking-wider text-muted-foreground uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Your message"
                    className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:scale-[1.02]"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </div>
            </form>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
