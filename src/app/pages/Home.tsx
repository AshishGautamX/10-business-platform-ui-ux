import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  ArrowLeftRight,
  Flag,
  Target,
  Lightbulb,
  Utensils,
  Bus,
  ShoppingBag,
} from "lucide-react"
import { PieChart, Pie, Cell } from "recharts"

function formatInr(value: number) {
  return `INR ${value.toLocaleString("en-IN")}`
}

export function Home() {
  const spendingData = [
    { name: "Food", value: 8400, color: "#e86042", percent: 30 },
    { name: "Transport", value: 4200, color: "#2caa84", percent: 15 },
    { name: "Shopping", value: 5200, color: "#f3c551", percent: 19 },
    { name: "Other", value: 10100, color: "#6a625b", percent: 36 },
  ]

  const quickActions = [
    { icon: ArrowLeftRight, label: "Log activity", path: "/transactions" },
    { icon: Flag, label: "Open mission", path: "/missions" },
    { icon: Target, label: "View goals", path: "/goals" },
    { icon: Lightbulb, label: "Read insight", path: "/insights" },
  ]

  const activity = [
    {
      id: 1,
      merchant: "Cafe Loop",
      category: "Food",
      icon: Utensils,
      amount: -420,
      tag: "social",
      time: "Today, 1:10 PM",
    },
    {
      id: 2,
      merchant: "Metro card top-up",
      category: "Transport",
      icon: Bus,
      amount: -700,
      tag: "essential",
      time: "Today, 9:30 AM",
    },
    {
      id: 3,
      merchant: "Freelance payout",
      category: "Income",
      icon: ShoppingBag,
      amount: 12000,
      tag: "income",
      time: "Yesterday, 7:40 PM",
    },
  ]

  return (
    <div className="p-4 pb-24 sm:p-6 md:p-8 md:pb-10">
      <div className="mx-auto max-w-[980px] space-y-8">
        <header className="space-y-2">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-pace-muted">Overview</p>
          <h1 className="text-[28px] font-bold leading-[1.05] text-pace-ink sm:text-[34px]">Good morning, Ashish</h1>
          <p className="text-[14px] font-semibold text-pace-muted sm:text-[15px]">Your next win this week is one focused mission.</p>
        </header>

        <section className="rounded-3xl border border-pace-border bg-[#fff3e8] p-5 md:p-6">
          <div className="grid gap-5 md:grid-cols-[1.3fr_1fr] md:items-end">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-pace-muted">Weekly safe spend</p>
              <p className="mt-2 text-[32px] font-bold leading-none text-pace-ink sm:text-[42px]">{formatInr(8200)}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-pace-border bg-pace-surface px-3 py-1 text-[12px] font-semibold text-pace-muted">
                  Income: {formatInr(97000)}
                </span>
                <span className="rounded-full border border-pace-border bg-pace-surface px-3 py-1 text-[12px] font-semibold text-pace-muted">
                  Spent: {formatInr(27900)}
                </span>
                <span className="rounded-full border border-pace-border bg-pace-surface px-3 py-1 text-[12px] font-semibold text-pace-muted">
                  Goal move: +{formatInr(3400)}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-pace-border bg-pace-surface p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">Active mission</p>
              <h2 className="mt-1 text-[20px] font-bold text-pace-ink sm:text-[22px]">Weekend spend cap</h2>
              <p className="mt-1 text-[13px] font-semibold text-pace-muted sm:text-[14px]">Keep Sat+Sun discretionary spend under INR 1,500.</p>
              <div className="mt-4 h-2 w-full rounded-full bg-pace-stone">
                <motion.div initial={{ width: 0 }} animate={{ width: "62%" }} className="h-2 rounded-full bg-pace-primary" />
              </div>
              <p className="mt-2 text-[12px] font-semibold text-pace-muted">62% complete this week</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
          <div className="rounded-3xl border border-pace-border bg-pace-surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Spending mix</h3>
              <p className="text-[13px] font-semibold text-pace-muted">This month</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative h-[190px] w-[190px]">
                <PieChart width={190} height={190}>
                  <Pie data={spendingData} dataKey="value" innerRadius={66} outerRadius={90} paddingAngle={4} stroke="none">
                    {spendingData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">Spent</p>
                  <p className="text-[24px] font-bold text-pace-ink">{formatInr(27900)}</p>
                </div>
              </div>

              <div className="mt-4 w-full space-y-2">
                {spendingData.map((entry) => (
                  <div key={entry.name} className="flex items-center justify-between text-[13px] font-semibold">
                    <div className="flex items-center gap-2 text-pace-muted">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                      {entry.name}
                    </div>
                    <span className="text-pace-ink">{entry.percent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-pace-border bg-pace-surface p-5">
            <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Next steps</h3>
            <p className="mt-1 text-[14px] font-semibold text-pace-muted">Small actions that move your mission forward.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.path}
                  className="rounded-2xl border border-pace-border bg-[#fff8f1] p-3 transition-colors hover:bg-[#f7ebdd]"
                >
                  <action.icon size={18} className="text-pace-primary" />
                  <p className="mt-2 text-[13px] font-bold text-pace-ink">{action.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-pace-border bg-pace-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[20px] font-bold text-pace-ink sm:text-[22px]">Recent activity</h3>
            <Link to="/transactions" className="text-[13px] font-bold text-pace-primary-strong">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {activity.map((item) => (
              <div key={item.id} className="flex items-center gap-3 rounded-2xl border border-pace-border bg-[#fffaf5] p-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-pace-border bg-pace-surface text-pace-primary">
                  <item.icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-bold text-pace-ink">{item.merchant}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-[12px] font-semibold text-pace-muted">{item.category}</span>
                    <span className="rounded-full border border-pace-border bg-pace-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-pace-muted">
                      {item.tag}
                    </span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className={`text-[13px] font-bold sm:text-[15px] ${item.amount < 0 ? "text-pace-ink" : "text-pace-mint"}`}>
                    {item.amount > 0 ? "+" : ""}{formatInr(Math.abs(item.amount))}
                  </p>
                  <p className="text-[11px] font-semibold text-pace-muted sm:text-[12px]">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <Link to="/missions" className="block rounded-3xl border border-pace-border bg-[#fff3e8] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">Mission insight</p>
            <h3 className="mt-2 text-[20px] font-bold text-pace-ink sm:text-[24px]">You are close to finishing this mission.</h3>
            <p className="mt-2 text-[14px] font-semibold text-pace-muted">
              Completing your weekend spend cap can free around INR 900 for your Emergency Cushion goal.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-pace-primary-strong">
              Open Missions <ArrowRight size={16} />
            </p>
          </Link>
        </section>
      </div>
    </div>
  )
}
