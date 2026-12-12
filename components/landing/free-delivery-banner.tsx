import { Gift, Snowflake } from "lucide-react"
import { HOLIDAY_OFFER_LAST_DAY } from "@/lib/holiday-offer"

export function FreeDeliveryBanner() {
  return (
    <div className="border-b border-red-800 bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-amber-100">
      <div className="mx-auto flex w-fit items-center justify-center gap-2 px-4 py-2 text-center text-sm font-semibold sm:text-base">
        <Gift className="size-4 shrink-0 text-red-300" aria-hidden="true" />
        <span>Year-end discount through {HOLIDAY_OFFER_LAST_DAY}</span>
        <Snowflake className="size-4 shrink-0 text-emerald-100" aria-hidden="true" />
      </div>
    </div>
  )
}
