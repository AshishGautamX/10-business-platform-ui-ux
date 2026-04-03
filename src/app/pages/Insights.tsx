import { useState } from "react"
import { ArrowRight, ChevronDown, Lightbulb } from "lucide-react"
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from "recharts"

const categoryData = [
  { name: "Food", amount: 8400, color: "#e86042" },
  { name: "Transport", amount: 4200, color: "#2caa84" },
  { name: "Shopping", amount: 5200, color: "#f3c551" },
  { name: "Bills", amount: 3900, color: "#6a625b" },
  { name: "Other", amount: 7400, color: "#b5a799" },
]

const dayPattern = [
  { day: "Mon", level: 1 },
  { day: "Tue", level: 2 },
  { day: "Wed", level: 1 },
  { day: "Thu", level: 2 },
  { day: "Fri", level: 4 },
  { day: "Sat", level: 5 },
  { day: "Sun", level: 4 },
]

const trendData = [
  { month: "Jan", spend: 40200, active: false },
  { month: "Feb", spend: 38700, active: false },
  { month: "Mar", spend: 42800, active: false },
  { month: "Apr", spend: 27900, active: true },
]

function formatInr(value: number) {
  return `INR ${value.toLocaleString("en-IN")}`
}

function heatColor(level: number) {
  if (level <= 1) return "#efe4d8"
  if (level <= 2) return "#f3c551"
  if (level <= 3) return "#f2a687"
  if (level <= 4) return "#eb7d60"
  return "#e86042"
}

export function Insights() {
  const [month] = useState("April 2026")

  return (
    <div className="p-4 pb-24 sm:p-6 md:p-8 md:pb-10">
      <div className="mx-auto max-w-[980px] space-y-7">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-pace-muted">Insights</p>
            <h1 className="text-[28px] font-bold leading-[1.05] text-pace-ink sm:text-[34px]">Spending patterns</h1>
            <p className="mt-1 text-[14px] font-semibold text-pace-muted sm:text-[15px]">Plain-language insights connected to weekly missions.</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full border border-pace-border bg-pace-surface px-4 py-2 text-[13px] font-bold text-pace-ink">
            {month}
            <ChevronDown size={15} className="text-pace-muted" />
          </button>
        </header>

        <section className="rounded-3xl border border-pace-border bg-[#fff3e8] p-5 md:p-6">
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-pace-muted">Pattern</p>
          <h2 className="mt-2 text-[24px] font-bold text-pace-ink sm:text-[28px]">Weekend food spend spikes above your baseline.</h2>
          <p className="mt-2 text-[15px] font-semibold text-pace-muted">
            You spent {formatInr(8400)} on dining this month, with 61% happening between Friday evening and Sunday.
          </p>
          <div className="mt-4 rounded-2xl border border-pace-border bg-pace-surface p-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-pace-muted">Suggested mission</p>
            <p className="mt-1 text-[16px] font-bold text-pace-ink">Weekend spend cap (INR 1,500)</p>
            <p className="mt-1 text-[13px] font-semibold text-pace-muted">Expected impact: free INR 900 to INR 1,200 for goals.</p>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
          <div className="rounded-3xl border border-pace-border bg-pace-surface p-5">
            <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Category breakdown</h3>
            <div className="mt-4 space-y-3">
              {categoryData.map((item) => (
                <div key={item.name} className="rounded-2xl border border-pace-border bg-[#fffaf5] p-3">
                  <div className="mb-2 flex items-center justify-between text-[13px] font-bold text-pace-ink">
                    <span>{item.name}</span>
                    <span>{formatInr(item.amount)}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-pace-stone">
                    <div
                      className="h-2 rounded-full"
                      style={{ width: `${Math.max(8, Math.round((item.amount / 27900) * 100))}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-pace-border bg-pace-surface p-5">
            <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">When spending peaks</h3>
            <p className="mt-1 text-[14px] font-semibold text-pace-muted">Higher color intensity means higher daily spend.</p>
            <div className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2">
              {dayPattern.map((day) => (
                <div key={day.day} className="space-y-2 text-center">
                  <div className="mx-auto h-8 w-8 rounded-lg sm:h-10 sm:w-10 sm:rounded-xl" style={{ backgroundColor: heatColor(day.level) }} />
                  <p className="text-[11px] font-bold text-pace-muted">{day.day}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-pace-border bg-[#fff3e8] p-3">
              <p className="text-[13px] font-bold text-pace-ink">Why it matters</p>
              <p className="mt-1 text-[13px] font-semibold text-pace-muted">
                Weekend spikes are the clearest source of budget drift this month.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-pace-border bg-pace-surface p-5">
            <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Monthly trend</h3>
            <div className="mt-4 h-[180px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData} margin={{ left: -20 }}>
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#6a625b", fontWeight: 700 }}
                  />
                  <Bar dataKey="spend" radius={[8, 8, 0, 0]} maxBarSize={42}>
                    {trendData.map((row) => (
                      <Cell key={row.month} fill={row.active ? "#e86042" : "#d9cebf"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-pace-border bg-pace-surface p-5">
            <div className="mb-3 flex items-center gap-2">
              <Lightbulb size={17} className="text-pace-primary" />
              <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Action card</h3>
            </div>
            <p className="text-[15px] font-semibold leading-relaxed text-pace-muted">
              Your weekday spend is steady. The easiest way to improve this month is to protect weekend discretionary spend.
            </p>
            <button className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-pace-primary-strong">
              Start Weekend Spend Cap <ArrowRight size={15} />
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
