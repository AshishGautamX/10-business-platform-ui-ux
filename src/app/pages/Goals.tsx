import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Plus, Shield, Plane, Laptop, Flag } from "lucide-react"
import { Button } from "../components/ui/Button"

function formatInr(value: number) {
  return `INR ${value.toLocaleString("en-IN")}`
}

export function Goals() {
  const [missionDone, setMissionDone] = useState(false)

  const goals = [
    {
      id: 1,
      title: "Emergency cushion",
      saved: 23500,
      target: 60000,
      percent: 39,
      due: "Target: Dec 2026",
      icon: Shield,
      tone: "#e86042",
    },
    {
      id: 2,
      title: "Travel fund",
      saved: 31000,
      target: 90000,
      percent: 34,
      due: "Target: Aug 2026",
      icon: Plane,
      tone: "#2caa84",
    },
    {
      id: 3,
      title: "Laptop upgrade",
      saved: 46000,
      target: 110000,
      percent: 42,
      due: "Target: Oct 2026",
      icon: Laptop,
      tone: "#6a625b",
    },
  ]

  return (
    <div className="p-4 pb-24 sm:p-6 md:p-8 md:pb-10">
      <div className="mx-auto max-w-[980px] space-y-7">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-pace-muted">Goals</p>
            <h1 className="text-[28px] font-bold leading-[1.05] text-pace-ink sm:text-[34px]">Goals linked to habits</h1>
            <p className="mt-1 text-[14px] font-semibold text-pace-muted sm:text-[15px]">Mission wins should directly boost what you are saving for.</p>
          </div>
          <Button variant="secondary" className="h-10 w-auto gap-2 px-4">
            <Plus size={16} /> New goal
          </Button>
        </header>

        <section className="grid gap-3">
          {goals.map((goal, index) => (
            <motion.article
              key={goal.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-pace-border bg-pace-surface p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-pace-border bg-[#fffaf5]">
                    <goal.icon size={18} style={{ color: goal.tone }} />
                  </div>
                  <div>
                    <h2 className="text-[20px] font-bold text-pace-ink">{goal.title}</h2>
                    <p className="text-[13px] font-semibold text-pace-muted">{goal.due}</p>
                  </div>
                </div>
                <span className="rounded-full border border-pace-border bg-[#fffaf5] px-3 py-1 text-[12px] font-bold text-pace-muted">
                  {goal.percent}%
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-1 text-[14px] font-semibold text-pace-muted sm:flex-row sm:items-center sm:justify-between">
                <span>
                  <strong className="text-pace-ink">{formatInr(goal.saved)}</strong> saved
                </span>
                <span>Target {formatInr(goal.target)}</span>
              </div>

              <div className="mt-2 h-2.5 w-full rounded-full bg-pace-stone">
                <div className="h-2.5 rounded-full" style={{ width: `${goal.percent}%`, backgroundColor: goal.tone }} />
              </div>
            </motion.article>
          ))}
        </section>

        <section className="rounded-3xl border border-pace-border bg-[#fff3e8] p-5 md:p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-pace-muted">This week mission impact</p>
              <h3 className="mt-1 text-[22px] font-bold text-pace-ink sm:text-[26px]">Weekend spend cap</h3>
              <p className="mt-1 text-[14px] font-semibold text-pace-muted">If completed, add an extra INR 900 to Emergency cushion.</p>
            </div>
            <div className="rounded-xl border border-pace-border bg-pace-surface px-3 py-2 text-left sm:text-right">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-pace-muted">Current status</p>
              <p className="text-[15px] font-bold text-pace-ink">62% complete</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => setMissionDone(true)} className="w-auto gap-2 px-4">
              <Flag size={15} /> Mark mission complete
            </Button>
            <button className="inline-flex items-center gap-2 text-[14px] font-bold text-pace-primary-strong">
              Open Missions <ArrowRight size={14} />
            </button>
          </div>

          {missionDone && (
            <div className="mt-4 rounded-2xl border border-[#b7e5d8] bg-[#e6f8f2] p-4">
              <p className="text-[14px] font-bold text-pace-ink">Great execution.</p>
              <p className="mt-1 text-[13px] font-semibold text-pace-muted">
                We moved INR 900 into your Emergency cushion. Keep this up for 4 weeks to build strong momentum.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
