import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Calculator } from "lucide-react"
import { Button } from "../components/ui/Button"

function formatInr(value: number) {
  return `INR ${value.toLocaleString("en-IN")}`
}

export function OnboardingSetup() {
  const navigate = useNavigate()
  const [income, setIncome] = useState("85000")

  const numericIncome = Number.parseInt(income.replace(/\D/g, "") || "0", 10)
  const essentials = Math.round(numericIncome * 0.5)
  const lifestyle = Math.round(numericIncome * 0.3)
  const future = Math.round(numericIncome * 0.2)
  const weeklySafe = Math.round((numericIncome - future) / 4)

  const splitCards = [
    { label: "Essentials", note: "Rent, bills, transport", amount: essentials, color: "bg-pace-primary" },
    { label: "Lifestyle", note: "Food, social, personal", amount: lifestyle, color: "bg-pace-yellow" },
    { label: "Future", note: "Goals and emergency", amount: future, color: "bg-pace-mint" },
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
          Quick setup
        </p>

        <h2 className="mt-4 text-[34px] font-bold leading-[1.05] text-pace-ink sm:text-[40px]">Set your monthly baseline.</h2>
        <p className="mt-3 max-w-[520px] text-[15px] font-medium text-pace-muted">
          This gives us your first mission and a weekly safe-to-spend range.
        </p>

        <div className="mt-7 rounded-3xl border border-pace-border bg-[#fff6ee] p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">Monthly income</p>
          <div className="mt-2 flex items-end gap-3">
            <span className="text-[16px] font-bold text-pace-muted">INR</span>
            <input
              type="text"
              value={income}
              onChange={(event) => setIncome(event.target.value)}
              className="w-full border-none bg-transparent p-0 text-[44px] font-bold leading-none text-pace-ink outline-none"
              placeholder="0"
            />
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-pace-border bg-[#fffaf5] p-4">
          <div className="mb-4 flex items-center gap-2">
            <Calculator size={16} className="text-pace-primary" />
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-pace-muted">Suggested split</p>
          </div>

          <div className="space-y-3">
            {splitCards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-xl border border-pace-border bg-pace-surface p-3"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className={`mt-[6px] block h-2.5 w-2.5 rounded-full ${card.color}`} />
                    <div>
                      <p className="text-[15px] font-bold text-pace-ink">{card.label}</p>
                      <p className="text-[12px] font-semibold text-pace-muted">{card.note}</p>
                    </div>
                  </div>
                  <p className="text-[15px] font-bold text-pace-ink">{formatInr(card.amount)}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-pace-border bg-[#fff3e8] px-3 py-2">
            <p className="text-[12px] font-bold text-pace-muted">Estimated weekly safe spend</p>
            <p className="text-[20px] font-bold text-pace-ink">{formatInr(weeklySafe)}</p>
          </div>
        </div>
      </div>

      <div className="space-y-5 pb-4 pt-8">
        <div className="flex gap-2">
          <div className="h-2 w-2 rounded-full bg-pace-stone" />
          <div className="h-2 w-2 rounded-full bg-pace-stone" />
          <div className="h-2 w-6 rounded-full bg-pace-primary" />
        </div>
        <Button onClick={() => navigate("/home")} className="gap-2">
          Start with Pace <ArrowRight size={18} />
        </Button>
      </div>
    </motion.div>
  )
}
