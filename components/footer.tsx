import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-sm text-muted-foreground">
          {"<AN /> "}
          <span className="text-foreground/60">{"// "}</span>
          <span className="text-foreground/40">2026</span>
        </p>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          Built with <Heart size={14} className="text-primary" /> by Akash N
        </p>
      </div>
    </footer>
  )
}
