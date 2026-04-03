import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Search, Utensils, Bus, ShoppingBag, Zap, Film, CheckCircle2 } from "lucide-react"
import { Button } from "../components/ui/Button"
import { cn } from "../lib/utils"

type TransactionItem = {
  id: number
  merchant: string
  category: string
  tag: "planned" | "unplanned" | "essential" | "social" | "income"
  icon: typeof Utensils
  color: string
  amount: number
  time: string
  missionImpact?: "helps" | "hurts"
}

type TransactionGroup = {
  dateGroup: string
  items: TransactionItem[]
}

const transactionsData: TransactionGroup[] = [
  {
    dateGroup: "Today",
    items: [
      {
        id: 1,
        merchant: "Cafe Loop",
        category: "Food",
        tag: "social",
        icon: Utensils,
        color: "text-pace-primary",
        amount: -420,
        time: "1:20 PM",
        missionImpact: "helps",
      },
      {
        id: 2,
        merchant: "City Metro",
        category: "Transport",
        tag: "essential",
        icon: Bus,
        color: "text-pace-mint",
        amount: -120,
        time: "9:10 AM",
      },
    ],
  },
  {
    dateGroup: "Yesterday",
    items: [
      {
        id: 3,
        merchant: "Market cart",
        category: "Shopping",
        tag: "planned",
        icon: ShoppingBag,
        color: "text-pace-yellow",
        amount: -860,
        time: "7:25 PM",
      },
      {
        id: 4,
        merchant: "Electricity bill",
        category: "Bills",
        tag: "essential",
        icon: Zap,
        color: "text-pace-muted",
        amount: -2300,
        time: "8:10 AM",
      },
      {
        id: 5,
        merchant: "Late-night order",
        category: "Food",
        tag: "unplanned",
        icon: Utensils,
        color: "text-pace-primary",
        amount: -670,
        time: "11:30 PM",
        missionImpact: "hurts",
      },
    ],
  },
  {
    dateGroup: "Mar 28",
    items: [
      {
        id: 6,
        merchant: "Stream subscription",
        category: "Entertainment",
        tag: "planned",
        icon: Film,
        color: "text-pace-muted",
        amount: -499,
        time: "10:00 AM",
      },
      {
        id: 7,
        merchant: "Freelance payout",
        category: "Income",
        tag: "income",
        icon: ShoppingBag,
        color: "text-pace-mint",
        amount: 12000,
        time: "4:00 PM",
      },
      {
        id: 8,
        merchant: "Quick grocery run",
        category: "Food",
        tag: "planned",
        icon: Utensils,
        color: "text-pace-primary",
        amount: -340,
        time: "6:45 PM",
        missionImpact: "helps",
      },
    ],
  },
]

const filters = ["All", "Food", "Transport", "Shopping", "Bills", "Entertainment", "Income"]

function formatInr(value: number) {
  return `INR ${value.toLocaleString("en-IN")}`
}

export function Transactions() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [search, setSearch] = useState("")
  const [selectedTx, setSelectedTx] = useState<TransactionItem | null>(null)

  const visibleGroups = useMemo(() => {
    return transactionsData
      .map((group) => {
        const items = group.items.filter((item) => {
          const matchesFilter = activeFilter === "All" || item.category === activeFilter
          const matchesSearch =
            search.trim().length === 0 ||
            item.merchant.toLowerCase().includes(search.toLowerCase()) ||
            item.category.toLowerCase().includes(search.toLowerCase())

          return matchesFilter && matchesSearch
        })

        return { ...group, items }
      })
      .filter((group) => group.items.length > 0)
  }, [activeFilter, search])

  return (
    <div className="relative h-full bg-pace-surface">
      <div className="sticky top-0 z-20 border-b border-pace-border bg-pace-surface px-4 pb-4 pt-6 sm:px-6 md:px-8">
        <h1 className="text-[28px] font-bold leading-[1.05] text-pace-ink sm:text-[34px]">Activity log</h1>
        <p className="mt-1 text-[14px] font-semibold text-pace-muted">Tagged transactions for clearer behavior patterns.</p>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[12px] font-bold transition-colors",
                activeFilter === filter
                  ? "border-pace-primary bg-pace-primary-soft text-pace-primary-strong"
                  : "border-pace-border bg-[#fffaf5] text-pace-muted hover:text-pace-ink"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="relative mt-4">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-pace-muted" />
          <input
            type="text"
            placeholder="Search merchant or category"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-12 w-full rounded-2xl border border-pace-border bg-[#fffaf5] pl-11 pr-3 text-[14px] font-semibold text-pace-ink outline-none"
          />
        </div>
      </div>

      <div className="space-y-6 p-4 pb-28 sm:p-6 md:p-8 md:pb-10">
        {visibleGroups.length === 0 && (
          <div className="rounded-2xl border border-pace-border bg-[#fffaf5] p-5 text-center">
            <p className="text-[14px] font-semibold text-pace-muted">No transactions match this filter yet.</p>
          </div>
        )}

        {visibleGroups.map((group) => (
          <section key={group.dateGroup}>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-pace-muted">{group.dateGroup}</p>
            <div className="space-y-2">
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedTx(item)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-pace-border bg-[#fffaf5] p-3 text-left transition-colors hover:bg-[#f7ebdd]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-pace-border bg-pace-surface">
                    <item.icon size={18} className={item.color} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-bold text-pace-ink">{item.merchant}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-semibold text-pace-muted">{item.category}</span>
                      <span className="rounded-full border border-pace-border bg-pace-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.07em] text-pace-muted">
                        {item.tag}
                      </span>
                      {item.missionImpact && (
                        <span
                          className={cn(
                            "rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.07em]",
                            item.missionImpact === "helps"
                              ? "border-[#b7e5d8] bg-[#e6f8f2] text-pace-mint"
                              : "border-[#edc2b8] bg-[#fceae4] text-pace-primary-strong"
                          )}
                        >
                          Mission {item.missionImpact}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className={cn("text-[13px] font-bold sm:text-[14px]", item.amount < 0 ? "text-pace-ink" : "text-pace-mint")}>
                      {item.amount > 0 ? "+" : ""}
                      {formatInr(Math.abs(item.amount))}
                    </p>
                    <p className="text-[11px] font-semibold text-pace-muted">{item.time}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <AnimatePresence>
        {selectedTx && (
          <>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTx(null)}
              className="absolute inset-0 z-40 bg-[rgba(31,26,22,0.35)]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="absolute bottom-0 left-0 right-0 z-50 max-h-[90vh] overflow-y-auto rounded-t-3xl border-t border-pace-border bg-pace-surface p-4 pb-10 sm:p-6"
            >
              <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-pace-stone" />

              <div className="mb-5 rounded-2xl border border-pace-border bg-[#fffaf5] p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">Transaction detail</p>
                <h2 className="mt-1 text-[22px] font-bold text-pace-ink sm:text-[24px]">{selectedTx.merchant}</h2>
                <p className="mt-1 text-[14px] font-semibold text-pace-muted">{selectedTx.category}</p>
                <p className={cn("mt-3 text-[20px] font-bold sm:text-[24px]", selectedTx.amount < 0 ? "text-pace-ink" : "text-pace-mint")}>
                  {selectedTx.amount > 0 ? "+" : ""}
                  {formatInr(Math.abs(selectedTx.amount))}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-xl border border-pace-border bg-[#fffaf5] p-3">
                  <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-pace-muted">Time</span>
                  <span className="ml-3 text-right text-[13px] font-semibold text-pace-ink">{selectedTx.time}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-pace-border bg-[#fffaf5] p-3">
                  <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-pace-muted">Tag</span>
                  <span className="ml-3 text-right text-[13px] font-semibold text-pace-ink">{selectedTx.tag}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-pace-border bg-[#fffaf5] p-3">
                  <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-pace-muted">Mission effect</span>
                  <span className="ml-3 text-right text-[13px] font-semibold text-pace-ink">
                    {selectedTx.missionImpact ? selectedTx.missionImpact : "Neutral"}
                  </span>
                </div>
                <div className="rounded-xl border border-pace-border bg-[#fffaf5] p-3">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-pace-muted">Reflection</p>
                  <p className="mt-1 text-[13px] font-semibold text-pace-muted">
                    {selectedTx.missionImpact === "helps"
                      ? "Good mission-aligned transaction. Keep this pattern going."
                      : selectedTx.missionImpact === "hurts"
                        ? "This spend works against the active mission. Consider a lower-cost swap next time."
                        : "Neutral activity. No mission adjustment needed."}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex gap-3">
                <Button variant="outline" className="border-pace-border">
                  Edit
                </Button>
                <Button variant="secondary" className="gap-2">
                  <CheckCircle2 size={16} /> Mark reviewed
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
