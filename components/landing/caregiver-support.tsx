import { ArrowDown, ArrowRight, Brain, Hand, HeartHandshake, ListChecks, TrendingUp } from "lucide-react"
import { OrderCta } from "@/components/landing/order-cta"

const steps = [
  { icon: ListChecks, title: "Build a manageable routine", text: "Set aside a short time for hand movement practice, following the guidance of their therapist or healthcare professional." },
  { icon: Hand, title: "Offer a helping hand", text: "The glove assists finger opening and closing, with adjustable settings to match comfortable practice." },
  { icon: HeartHandshake, title: "Be there for the small steps", text: "Support regular practice and notice everyday changes together, without rushing or forcing movement." },
]

const recoverySteps = [
  { icon: Hand, title: "Daily stimulation", text: "Make assisted hand movement part of the daily routine, with practice at home between hospital visits." },
  { icon: Brain, title: "Develop neural pathways", text: "Repeated movement and sensory feedback help the brain practise and strengthen the connections used to move the hands." },
  { icon: TrendingUp, title: "Quick recovery", text: "With consistent practice, these efforts can begin to show as visible improvements in hand control. The time it takes to see results varies from person to person." },
]

export function CaregiverSupport({ recoveryFocused = false }: { recoveryFocused?: boolean }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Support for the person beside them</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{recoveryFocused ? "A clear pathway to faster recovery." : "A clearer routine for your loved one"}</h2>
          {recoveryFocused && <p className="mt-5 leading-relaxed text-muted-foreground">The path to recovery after a stroke can feel unclear and overwhelming. A practical place to start is with your hands: repeated movement and sensory feedback send signals to the brain, helping it strengthen and reorganise the connections used for everyday tasks. With consistent practice and professional guidance, small movements can become meaningful steps forward.</p>}
          {!recoveryFocused && (
            <p className="mt-5 leading-relaxed text-muted-foreground">
              The hands need to be stimulated multiple times a day, and a weekly hospital visit is not enough to do the job. Leaving the hands unstimulated can be dangerous, especially in the early stages after a stroke, because this is when it is easier for the brain to form new neural pathways that aid quick recovery. The gloves are important for continuous stimulation if quick recovery is your goal.
            </p>
          )}
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {(recoveryFocused ? steps : recoverySteps).map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="relative rounded-2xl border bg-card p-6 sm:p-8">
              {!recoveryFocused && <span className="absolute right-5 top-5 text-xs font-semibold tracking-widest text-primary/60">STEP {String(index + 1).padStart(2, "0")}</span>}
              <Icon aria-hidden="true" className="h-7 w-7 text-primary" />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              {!recoveryFocused && index < recoverySteps.length - 1 && <>
                <ArrowDown aria-hidden="true" className="absolute -bottom-7 left-1/2 h-5 w-5 -translate-x-1/2 text-primary md:hidden" />
                <ArrowRight aria-hidden="true" className="absolute -right-7 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary md:block" />
              </>}
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">A support tool for guided practice, used alongside professional care. Individual needs and results vary.</p>
        <OrderCta className="mt-8" label={recoveryFocused ? "Choose a bundle for your family" : "Order Now"} />
      </div>
    </section>
  )
}
