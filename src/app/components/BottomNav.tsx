import { NavLink } from "react-router-dom"
import {
  Home,
  ArrowLeftRight,
  Target,
  Flag,
  PieChart,
  User,
} from "lucide-react"

export function BottomNav() {
  const navItems = [
    { name: "Home", path: "/home", icon: Home, exact: true },
    { name: "Activity", path: "/transactions", icon: ArrowLeftRight },
    { name: "Goals", path: "/goals", icon: Target },
    { name: "Missions", path: "/missions", icon: Flag },
    { name: "Insights", path: "/insights", icon: PieChart },
    { name: "Profile", path: "/profile", icon: User },
  ]

  return (
    <nav className="fixed inset-x-0 bottom-0 z-[60] border-t border-pace-border bg-pace-surface/95 pb-[calc(env(safe-area-inset-bottom)+0.35rem)] pt-1 shadow-[0_-4px_14px_rgba(31,26,22,0.08)] backdrop-blur">
      <ul className="mx-auto grid w-full max-w-[980px] grid-cols-6 gap-1 px-2">
      {navItems.map((item) => (
        <li key={item.path}>
          <NavLink
            to={item.path}
            end={item.exact}
            className={({ isActive }) =>
              `flex h-[56px] flex-col items-center justify-center rounded-xl text-[9px] font-semibold leading-none tracking-[0.01em] transition-colors ${
                isActive
                  ? "bg-pace-primary-soft text-pace-primary-strong"
                  : "text-pace-muted hover:text-pace-ink"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={17} strokeWidth={isActive ? 2.4 : 2.1} />
                <span className="mt-0.5 max-w-full truncate px-1 whitespace-nowrap">{item.name}</span>
              </>
            )}
          </NavLink>
        </li>
      ))}
      </ul>
    </nav>
  )
}
