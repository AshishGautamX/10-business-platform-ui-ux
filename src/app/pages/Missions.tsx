import { motion } from "framer-motion"
import { CheckCircle2, CircleDotDashed, Flag, Lightbulb, MoveRight, Timer } from "lucide-react"
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from "recharts"

const weeklyMissionHistory = [
  { week: "W1", completed: 1 },
  { week: "W2", completed: 1 },
  { week: "W3", completed: 0 },
  { week: "W4", completed: 1 },
]

function formatInr(value: number) {
  return `INR ${value.toLocaleString("en-IN")}`
}

export function Missions() {
  const capLimit = 1500
  const currentSpend = 920
  const progress = Math.min(100, Math.round((currentSpend / capLimit) * 100))

  const alternatives = [
    { title: "No-cab weekday", impact: "Potential save: INR 700", duration: "5 days" },
    { title: "2 home-cooked dinners", impact: "Potential save: INR 650", duration: "1 week" },
    { title: "Log impulse buys", impact: "Pattern clarity in 3 days", duration: "3 days" },
  ]

  return (
    <div className="p-4 pb-24 sm:p-6 md:p-8 md:pb-10">
      <div className="mx-auto max-w-[980px] space-y-7">
        <header className="space-y-2">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-pace-muted">Missions</p>
          <h1 className="text-[28px] font-bold leading-[1.05] text-pace-ink sm:text-[34px]">Money Missions</h1>
          <p className="text-[15px] font-semibold text-pace-muted">
            Weekly habit challenges generated from your spending patterns.
          </p>
        </header>

        <section className="rounded-3xl border border-pace-border bg-[#fff3e8] p-5 md:p-6">
          <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-pace-border bg-pace-surface px-3 py-1">
                <Flag size={14} className="text-pace-primary" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">Active this week</span>
              </div>
              <h2 className="mt-3 text-[24px] font-bold text-pace-ink sm:text-[28px]">Weekend spend cap</h2>
              <p className="mt-2 text-[15px] font-semibold text-pace-muted">
                Keep discretionary spend under {formatInr(capLimit)} across Saturday and Sunday.
              </p>

              <div className="mt-5 rounded-2xl border border-pace-border bg-pace-surface p-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-pace-muted">Why this mission</p>
                <p className="mt-2 text-[14px] font-semibold text-pace-ink">
                  Weekend dining and delivery costs were 34% above your weekday baseline for 3 straight weeks.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-pace-border bg-pace-surface p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">Progress</p>
              <p className="mt-1 text-[26px] font-bold text-pace-ink">{progress}%</p>
              <div className="mt-3 h-2 w-full rounded-full bg-pace-stone">
                <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-2 rounded-full bg-pace-primary" />
              </div>
              <div className="mt-4 space-y-2 text-[13px] font-semibold text-pace-muted">
                <p className="flex items-center justify-between">
                  <span>Current spend</span>
                  <span className="text-pace-ink">{formatInr(currentSpend)}</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Remaining budget</span>
                  <span className="text-pace-ink">{formatInr(capLimit - currentSpend)}</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Estimated goal boost</span>
                  <span className="text-pace-mint">+{formatInr(900)}</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
          <div className="rounded-3xl border border-pace-border bg-pace-surface p-5">
            <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Mission checklist</h3>
            <div className="mt-4 space-y-2">
              <div className="flex items-start gap-3 rounded-2xl border border-pace-border bg-[#fffaf5] p-3">
                <CheckCircle2 size={18} className="mt-0.5 text-pace-mint" />
                <div>
                  <p className="text-[14px] font-bold text-pace-ink">No food delivery before noon</p>
                  <p className="text-[12px] font-semibold text-pace-muted">Completed on Saturday morning.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-pace-border bg-[#fffaf5] p-3">
                <CircleDotDashed size={18} className="mt-0.5 text-pace-primary" />
                <div>
                  <p className="text-[14px] font-bold text-pace-ink">Cap social outing budget</p>
                  <p className="text-[12px] font-semibold text-pace-muted">Current spend is within mission guardrail.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-pace-border bg-[#fffaf5] p-3">
                <Timer size={18} className="mt-0.5 text-pace-muted" />
                <div>
                  <p className="text-[14px] font-bold text-pace-ink">Log one short reflection</p>
                  <p className="text-[12px] font-semibold text-pace-muted">Pending for Sunday evening check-in.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-pace-border bg-pace-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Recent mission streak</h3>
              <span className="rounded-full border border-pace-border bg-[#fff3e8] px-2 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-pace-muted">
                Last 4 weeks
              </span>
            </div>
            <div className="mt-4 h-[170px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyMissionHistory}>
                  <XAxis
                    dataKey="week"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#6a625b", fontWeight: 700 }}
                  />
                  <Bar dataKey="completed" radius={[8, 8, 0, 0]} maxBarSize={50}>
                    {weeklyMissionHistory.map((row) => (
                      <Cell key={row.week} fill={row.completed ? "#e86042" : "#d9cebf"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 text-[13px] font-semibold text-pace-muted">
              You completed 3 of 4 recent missions. Consistency is improving.
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-pace-border bg-pace-surface p-5">
          <div className="mb-4 flex items-center gap-2">
            <Lightbulb size={18} className="text-pace-primary" />
            <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Alternative missions</h3>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {alternatives.map((mission) => (
              <article key={mission.title} className="rounded-2xl border border-pace-border bg-[#fffaf5] p-4">
                <p className="text-[16px] font-bold text-pace-ink">{mission.title}</p>
                <p className="mt-2 text-[13px] font-semibold text-pace-muted">{mission.impact}</p>
                <p className="mt-1 text-[12px] font-semibold text-pace-muted">Duration: {mission.duration}</p>
                <button className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold text-pace-primary-strong">
                  Set as next mission <MoveRight size={14} />
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
