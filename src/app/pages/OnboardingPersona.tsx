import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Briefcase, PenTool, Layers, Zap, CheckCircle2 } from "lucide-react"
import { Button } from "../components/ui/Button"
import { cn } from "../lib/utils"

export function OnboardingPersona() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string | null>(null)

  const options = [
    {
      id: "salaried",
      title: "Salaried",
      desc: "Stable monthly income and fixed bills.",
      icon: Briefcase,
    },
    {
      id: "freelance",
      title: "Freelance",
      desc: "Variable projects and changing monthly flow.",
      icon: PenTool,
    },
    {
      id: "mixed",
      title: "Mixed income",
      desc: "Primary salary plus freelance or side income.",
      icon: Layers,
    },
    {
      id: "transition",
      title: "In transition",
      desc: "Building a new routine while income is shifting.",
      icon: Zap,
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
          Setup profile
        </p>
        <h2 className="mt-4 text-[34px] font-bold leading-[1.05] text-pace-ink sm:text-[40px]">
          What best describes your money flow?
        </h2>
        <p className="mt-3 max-w-[520px] text-[15px] font-medium text-pace-muted">
          We use this to shape your first weekly missions and insights.
        </p>

        <div className="mt-8 grid gap-3">
          {options.map((option, index) => {
            const isSelected = selected === option.id

            return (
              <motion.button
                key={option.id}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.08 }}
                type="button"
                onClick={() => setSelected(option.id)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-colors",
                  isSelected
                    ? "border-pace-primary bg-pace-primary-soft"
                    : "border-pace-border bg-[#fffaf5] hover:bg-[#fdf3e9]"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "mt-1 flex h-10 w-10 items-center justify-center rounded-xl border",
                        isSelected
                          ? "border-pace-primary bg-pace-surface text-pace-primary"
                          : "border-pace-border bg-pace-surface text-pace-muted"
                      )}
                    >
                      <option.icon size={18} />
                    </div>
                    <div>
                      <p className="text-[18px] font-bold text-pace-ink">{option.title}</p>
                      <p className="mt-1 text-[14px] font-semibold text-pace-muted">{option.desc}</p>
                    </div>
                  </div>
                  {isSelected && <CheckCircle2 size={20} className="text-pace-primary" />}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      <div className="space-y-5 pb-4 pt-8">
        <div className="flex gap-2">
          <div className="h-2 w-2 rounded-full bg-pace-stone" />
          <div className="h-2 w-6 rounded-full bg-pace-primary" />
          <div className="h-2 w-2 rounded-full bg-pace-stone" />
        </div>
        <Button onClick={() => navigate("/onboarding/setup")} disabled={!selected}>
          Continue
        </Button>
      </div>
    </motion.div>
  )
}
