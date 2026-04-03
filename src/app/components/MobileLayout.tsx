import { NavLink, Outlet } from "react-router-dom"
import { BottomNav } from "./BottomNav"
import {
  Home,
  ArrowLeftRight,
  Target,
  Flag,
  PieChart,
  User,
} from "lucide-react"

export function MobileLayout() {
  const navItems = [
    { name: "Home", path: "/home", icon: Home, exact: true },
    { name: "Activity", path: "/transactions", icon: ArrowLeftRight },
    { name: "Goals", path: "/goals", icon: Target },
    { name: "Missions", path: "/missions", icon: Flag },
    { name: "Insights", path: "/insights", icon: PieChart },
    { name: "Profile", path: "/profile", icon: User },
  ]

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-pace-bg p-0 md:p-6">
      <div className="mx-auto flex w-full max-w-[1180px] overflow-x-hidden md:gap-6">
        <aside className="hidden md:flex md:w-[250px] md:flex-col md:rounded-[28px] md:border md:border-pace-border md:bg-pace-surface md:px-4 md:py-5 md:shadow-[0_10px_30px_rgba(31,26,22,0.08)]">
          <div className="mb-6 rounded-2xl border border-pace-border bg-[#fff5ed] px-4 py-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-pace-muted">
              Pace
            </p>
            <h1 className="mt-1 text-[24px] font-bold text-pace-ink">Money that moves with you</h1>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-semibold transition-colors ${
                    isActive
                      ? "bg-pace-primary-soft text-pace-primary-strong"
                      : "text-pace-muted hover:bg-[#f8efe5] hover:text-pace-ink"
                  }`
                }
              >
                <item.icon size={17} />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="relative flex min-h-screen min-w-0 flex-1 flex-col overflow-x-hidden bg-pace-surface text-pace-ink md:min-h-[calc(100vh-3rem)] md:rounded-[28px] md:border md:border-pace-border md:shadow-[0_10px_30px_rgba(31,26,22,0.08)]">
          <div className="flex-1 overflow-y-auto overflow-x-hidden pb-[112px] md:pb-8 hide-scrollbar">
            <Outlet />
          </div>
          <div className="md:hidden">
            <BottomNav />
          </div>
        </div>
      </div>
    </div>
  )
}
