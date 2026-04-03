import { NavLink } from "react-router-dom"
import { Home, ArrowLeftRight, Target, PieChart, User } from "lucide-react"

export function BottomNav() {
  const navItems = [
    { name: "Home", path: "/home", icon: Home },
    { name: "Transactions", path: "/transactions", icon: ArrowLeftRight },
    { name: "Goals", path: "/goals", icon: Target },
    { name: "Insights", path: "/insights", icon: PieChart },
    { name: "Profile", path: "/profile", icon: User },
  ]

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 h-[80px] pb-4 px-6 flex justify-between items-center z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 w-12 h-12 ${
              isActive ? "text-indigo-600" : "text-gray-400"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <item.icon
                size={24}
                strokeWidth={isActive ? 2.5 : 2}
                className={isActive ? "fill-indigo-600 text-indigo-600" : ""}
              />
              <span className="text-[10px] font-medium">{item.name}</span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  )
}
