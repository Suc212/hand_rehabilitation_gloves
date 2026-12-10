"use client"

import { useEffect, useState } from "react"
import { Gift, Snowflake } from "lucide-react"

// Ghana uses UTC, so the campaign runs through December 31, 2026 locally.
const OFFER_END_MS = Date.UTC(2027, 0, 1)
const CAMPAIGN_WORDS = ["love", "healing", "hope", "care"]

export function getRemainingSeconds(now: number) {
  return Math.max(0, Math.ceil((OFFER_END_MS - now) / 1000))
}

export function DiscountCountdown({ savings }: { savings?: number } = {}) {
  const [remaining, setRemaining] = useState<number | null>(null)
  const [wordIndex, setWordIndex] = useState(0)
  const offerIsActive = remaining !== null && remaining > 0
  const showSavings = savings !== undefined

  useEffect(() => {
    if (getRemainingSeconds(Date.now()) === 0) return

    const update = () => {
      const seconds = getRemainingSeconds(Date.now())
      setRemaining(seconds)
      if (seconds === 0) window.clearInterval(interval)
    }
    const interval = window.setInterval(update, showSavings ? 60_000 : 250)
    update()
    document.addEventListener("visibilitychange", update)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", update)
    }
  }, [showSavings])

  useEffect(() => {
    if (!offerIsActive || showSavings) return

    const interval = window.setInterval(() => {
      setWordIndex((index) => (index + 1) % CAMPAIGN_WORDS.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [offerIsActive, showSavings])

  if (!remaining) return null

  if (showSavings) {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-emerald-800 bg-emerald-950 p-4 text-amber-50">
        <Gift className="mt-0.5 size-5 shrink-0 text-amber-300" aria-hidden="true" />
        <div>
          <p className="font-semibold">Christmas Discount</p>
          <p className="mt-1 text-sm text-amber-100">
            Save <strong className="text-amber-300">GH₵{savings.toLocaleString()}</strong> on your selection through December 31.
          </p>
        </div>
      </div>
    )
  }

  const units = [
    Math.floor(remaining / 86400),
    Math.floor((remaining % 86400) / 3600),
    Math.floor((remaining % 3600) / 60),
    remaining % 60,
  ]
  return (
    <div className="relative mb-5 overflow-hidden rounded-2xl border border-emerald-800 bg-gradient-to-br from-emerald-950 to-green-900 p-4 text-white sm:p-5">
      <Snowflake className="pointer-events-none absolute -right-4 -top-5 size-28 rotate-12 text-emerald-100/15" aria-hidden="true" />
      <div className="relative flex items-center gap-3">
        <span className="rounded-xl bg-red-700 p-2.5 text-white">
          <Gift className="size-5" aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">Start Now</h2>
      </div>
      <div className="relative mt-4 flex items-start gap-2 sm:gap-3" role="timer" aria-label="Time remaining for the year-end offer" aria-live="off">
        {["Days", "Hours", "Minutes", "Seconds"].map((label, index) => (
          <div key={label} className="relative min-w-0 flex-1 text-center">
            <span className="block rounded-xl border border-amber-100/25 bg-black/20 py-2.5 text-2xl font-semibold tabular-nums tracking-tight text-amber-100 sm:text-3xl">{String(units[index]).padStart(2, "0")}</span>
            <span className="mt-2 block text-[10px] font-medium uppercase tracking-wide text-emerald-50">{label}</span>
          </div>
        ))}
      </div>
      <p className="relative mt-4 text-2xl font-medium leading-tight sm:text-3xl">
        <span className="sr-only">of love, healing, hope, and care</span>
        <span aria-hidden="true">
          of{" "}
          <strong className="font-extrabold text-amber-300 [text-shadow:0_0_8px_rgba(252,211,77,0.35)]">
            <span className="motion-reduce:hidden">{CAMPAIGN_WORDS[wordIndex]}</span>
            <span className="hidden motion-reduce:inline">love</span>
          </strong>
        </span>
      </p>
      <p className="relative mt-2 text-sm leading-relaxed text-amber-300">
        Enjoy an end of the year discount on all bundles as you start your recovery journey.
      </p>
    </div>
  )
}
