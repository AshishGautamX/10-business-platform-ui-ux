import { motion } from "framer-motion"
import {
  Bell,
  ChevronRight,
  CreditCard,
  HelpCircle,
  LayoutGrid,
  Shield,
  SlidersHorizontal,
  User,
} from "lucide-react"

const groups = [
  {
    title: "Account",
    items: [
      { label: "Profile details", icon: User },
      { label: "Connected accounts", icon: CreditCard },
      { label: "Notifications", icon: Bell },
    ],
  },
  {
    title: "Mission preferences",
    items: [
      { label: "Mission style", icon: SlidersHorizontal, value: "Balanced" },
      { label: "Challenge frequency", icon: LayoutGrid, value: "Weekly" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Privacy and security", icon: Shield },
      { label: "Help center", icon: HelpCircle },
    ],
  },
]

export function Profile() {
  return (
    <div className="p-4 pb-32 sm:p-6 md:p-8 md:pb-10">
      <div className="mx-auto max-w-[980px] space-y-7">
        <header className="rounded-3xl border border-pace-border bg-[#fff3e8] p-5 md:p-6">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-pace-muted">Profile</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-pace-border bg-pace-surface">
              <span className="text-[20px] font-bold text-pace-primary">AG</span>
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-[28px] font-bold leading-[1.05] text-pace-ink sm:text-[32px]">Ashish Gautam</h1>
              <p className="mt-1 text-[13px] font-semibold text-pace-muted sm:text-[14px]">Early-career mixed-income professional</p>
            </div>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            <div className="rounded-xl border border-pace-border bg-pace-surface p-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-pace-muted">Member since</p>
              <p className="mt-1 text-[15px] font-bold text-pace-ink">Apr 2026</p>
            </div>
            <div className="rounded-xl border border-pace-border bg-pace-surface p-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-pace-muted">Missions completed</p>
              <p className="mt-1 text-[15px] font-bold text-pace-ink">3 / 4 weeks</p>
            </div>
            <div className="rounded-xl border border-pace-border bg-pace-surface p-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-pace-muted">Goals active</p>
              <p className="mt-1 text-[15px] font-bold text-pace-ink">3</p>
            </div>
          </div>
        </header>

        {groups.map((group, groupIndex) => (
          <section key={group.title}>
            <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.1em] text-pace-muted">{group.title}</p>
            <div className="space-y-2">
              {group.items.map((item, itemIndex) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: groupIndex * 0.07 + itemIndex * 0.05 }}
                  type="button"
                  className="flex w-full items-center justify-between gap-3 overflow-hidden rounded-2xl border border-pace-border bg-pace-surface p-4 text-left transition-colors hover:bg-[#fffaf5]"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-pace-border bg-[#fffaf5] text-pace-primary">
                      <item.icon size={17} />
                    </div>
                    <span className="truncate text-[15px] font-bold text-pace-ink">{item.label}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {item.value && (
                      <span className="max-w-[82px] truncate text-[12px] font-semibold text-pace-muted sm:max-w-none">
                        {item.value}
                      </span>
                    )}
                    <ChevronRight size={16} className="text-pace-muted" />
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        ))}

        <footer className="hidden pt-2 text-center md:block">
          <p className="text-[12px] font-semibold text-pace-muted">Pace v1.1 - Built for habit-driven money growth</p>
        </footer>

        <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+64px)] z-40 px-4 md:hidden pointer-events-none">
          <p className="mx-auto w-full max-w-[980px] rounded-xl border border-pace-border bg-pace-surface/95 px-3 py-2 text-center text-[11px] font-semibold text-pace-muted shadow-[0_4px_14px_rgba(31,26,22,0.08)] backdrop-blur">
            Pace v1.1 - Built for habit-driven money growth
          </p>
        </div>
      </div>
    </div>
  )
}
