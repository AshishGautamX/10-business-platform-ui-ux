import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { ChevronRight, Lightbulb, Flag, LineChart } from "lucide-react"
import { Button } from "../components/ui/Button"

export function OnboardingFeatures() {
  const navigate = useNavigate()

  const features = [
    {
      icon: Lightbulb,
      title: "See patterns quickly",
      desc: "We turn your weekly activity into plain-language insights.",
    },
    {
      icon: Flag,
      title: "Take one mission",
      desc: "Get a focused weekly habit challenge based on your behavior.",
    },
    {
      icon: LineChart,
      title: "Track real impact",
      desc: "Watch mission wins move your savings goals forward.",
    },
  ]

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 28 }}
      className="mx-auto flex min-h-screen w-full max-w-[620px] flex-col bg-pace-surface p-6 sm:p-10"
    >
      <div className="flex-1">
        <p className="inline-flex rounded-full border border-pace-border bg-[#fff3e8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">
          How Pace works
        </p>

        <h2 className="mt-4 text-[34px] font-bold leading-[1.05] text-pace-ink sm:text-[40px]">
          Insight to mission to momentum.
        </h2>
        <p className="mt-4 max-w-[520px] text-[15px] font-medium leading-relaxed text-pace-muted">
          The product is designed for mixed money rhythms. Salary month, freelance month, or both, Pace keeps your
          next action clear.
        </p>

        <div className="mt-8 space-y-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-pace-border bg-[#fffaf5] p-4"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-pace-border bg-pace-surface text-pace-primary">
                  <feature.icon size={20} />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-pace-ink">{feature.title}</h3>
                  <p className="mt-1 text-[14px] font-semibold text-pace-muted">{feature.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="space-y-5 pb-4 pt-8">
        <div className="flex gap-2">
          <div className="h-2 w-6 rounded-full bg-pace-primary" />
          <div className="h-2 w-2 rounded-full bg-pace-stone" />
          <div className="h-2 w-2 rounded-full bg-pace-stone" />
        </div>
        <Button onClick={() => navigate("/onboarding/persona")} className="gap-2">
          Continue <ChevronRight size={18} />
        </Button>
      </div>
    </motion.div>
  )
}
