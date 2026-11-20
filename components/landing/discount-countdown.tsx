"use client"

import { useEffect, useState } from "react"
import { Timer } from "lucide-react"

const WEEK_MS = 7 * 24 * 60 * 60 * 1000
// A shared, fixed epoch keeps every visitor on the same seven-day cycle.
const START_MS = Date.UTC(2026, 10, 16, 1, 27, 18)

export function getRemainingSeconds(now: number) {
  const elapsed = Math.max(0, now - START_MS)
  return Math.ceil((WEEK_MS - (elapsed % WEEK_MS)) / 1000)
}

export function DiscountCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null)

  useEffect(() => {
    const update = () => setRemaining(getRemainingSeconds(Date.now()))
    update()
    const interval = window.setInterval(update, 250)
    document.addEventListener("visibilitychange", update)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  const units = remaining === null ? null : [
    Math.floor(remaining / 86400),
    Math.floor((remaining % 86400) / 3600),
    Math.floor((remaining % 3600) / 60),
    remaining % 60,
  ]
  const timeLeft = units === null
    ? "Limited time"
    : units[0] === 0
      ? "Less than a day"
      : `${units[0]} ${units[0] === 1 ? "day" : "days"}`

  return (
    <div className="relative mb-5 overflow-hidden rounded-2xl border border-red-500/15 bg-gradient-to-br from-red-50/80 via-background to-background p-4 sm:p-5 dark:from-red-950/20">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-red-600 dark:text-red-400">
        <Timer className="h-3.5 w-3.5" aria-hidden="true" /> Limited-time discount
      </div>
      <h2 className="mt-3 max-w-sm text-lg font-semibold leading-snug tracking-tight text-red-700 dark:text-red-400">{timeLeft} before offer ends</h2>
      <p className="mt-1.5 text-xs text-muted-foreground">Save <span className="font-semibold text-red-600 dark:text-red-400">GH₵1,000</span> per unit before the discount ends.</p>
      <div className="mt-4 flex items-start gap-2 sm:gap-3" role="timer" aria-label="Time remaining in the seven-day offer" aria-live="off">
        {["Days", "Hours", "Minutes", "Seconds"].map((label, index) => (
          <div key={label} className="relative min-w-0 flex-1 text-center">
            {index > 0 && <span aria-hidden="true" className="absolute -left-1.5 top-2.5 text-lg font-light text-red-400/70 sm:-left-2">:</span>}
            <span className="block rounded-xl border border-red-500/10 bg-background/80 py-2.5 text-2xl font-semibold tabular-nums tracking-tight text-red-700 shadow-[0_2px_8px_-4px_rgba(185,28,28,0.15)] dark:text-red-400 sm:text-3xl">{units ? String(units[index]).padStart(2, "0") : "--"}</span>
            <span className="mt-2 block text-[9px] font-medium uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
