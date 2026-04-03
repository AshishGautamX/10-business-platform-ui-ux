import { motion } from "framer-motion"
import { 
  User, Link as LinkIcon, Bell, DollarSign, 
  Grid, Repeat, Moon, Shield, HelpCircle, ChevronRight, LogOut 
} from "lucide-react"

const groups = [
  {
    title: "Account",
    items: [
      { label: "Edit Profile", icon: User },
      { label: "Linked Accounts", icon: LinkIcon },
      { label: "Notification Preferences", icon: Bell },
    ]
  },
  {
    title: "Budget & Goals",
    items: [
      { label: "Monthly Budget", icon: DollarSign },
      { label: "Spending Categories", icon: Grid },
      { label: "Recurring Expenses", icon: Repeat },
    ]
  },
  {
    title: "App",
    items: [
      { label: "Appearance", icon: Moon, extra: "Light" },
      { label: "Data & Privacy", icon: Shield },
      { label: "Help & Support", icon: HelpCircle },
    ]
  }
]

export function Profile() {
  return (
    <div className="p-6 pb-24 bg-gray-50/50 min-h-full">
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-gray-200 border-4 border-white shadow-sm mb-4 relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150&h=150" 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-[22px] font-bold text-gray-900 mb-1">Aryan Sharma</h1>
        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider mb-6">
          First-job Professional
        </span>

        <div className="w-full bg-indigo-50/50 rounded-[20px] p-5 flex divide-x divide-indigo-100 border border-indigo-50">
          <div className="flex-1 flex flex-col items-center">
            <span className="text-[12px] text-gray-500 font-medium mb-1">Member since</span>
            <span className="text-[16px] font-bold text-gray-900">Feb 2026</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <span className="text-[12px] text-gray-500 font-medium mb-1">Flo Score</span>
            <span className="text-[16px] font-bold text-indigo-600">74</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <span className="text-[12px] text-gray-500 font-medium mb-1">Goals</span>
            <span className="text-[16px] font-bold text-emerald-600">2</span>
          </div>
        </div>
      </div>

      <div className="space-y-6 mb-10">
        {groups.map((g, index) => (
          <div key={g.title}>
            <h3 className="text-[14px] font-bold text-gray-400 uppercase tracking-wider mb-3 ml-2">
              {g.title}
            </h3>
            <div className="bg-white rounded-[20px] border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] overflow-hidden divide-y divide-gray-100">
              {g.items.map((item, i) => (
                <motion.button 
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + i * 0.05 }}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                      <item.icon size={20} />
                    </div>
                    <span className="text-[16px] font-semibold text-gray-900">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.extra && <span className="text-[14px] text-gray-400 font-medium">{item.extra}</span>}
                    <ChevronRight size={20} className="text-gray-300" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 pb-8">
        <p className="text-[12px] text-gray-400 font-medium">Flo App v1.0.4</p>
        <button className="flex items-center gap-2 text-red-500 font-bold hover:text-red-600 transition-colors py-2 px-6 rounded-full hover:bg-red-50">
          <LogOut size={18} /> Sign out
        </button>
      </div>
    </div>
  )
}
