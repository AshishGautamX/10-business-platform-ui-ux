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
    <nav className="absolute bottom-0 left-0 right-0 border-t border-pace-border bg-pace-surface px-2 pb-2 pt-1 shadow-[0_-4px_14px_rgba(31,26,22,0.08)] z-50">
      <ul className="grid grid-cols-6 gap-1">
      {navItems.map((item) => (
        <li key={item.path}>
          <NavLink
            to={item.path}
            end={item.exact}
            className={({ isActive }) =>
              `flex h-[58px] flex-col items-center justify-center rounded-xl text-[10px] font-semibold tracking-[0.02em] transition-colors ${
                isActive
                  ? "bg-pace-primary-soft text-pace-primary-strong"
                  : "text-pace-muted hover:text-pace-ink"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={17} strokeWidth={isActive ? 2.4 : 2.1} />
                <span>{item.name}</span>
              </>
            )}
          </NavLink>
        </li>
      ))}
      </ul>
    </nav>
  )
}
