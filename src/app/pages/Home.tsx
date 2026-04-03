import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { 
  Plus, ArrowRightLeft, Target, FileText, 
  Coffee, Bus, Film, MoreHorizontal, ArrowUpRight, ArrowDownRight
} from "lucide-react"
import { PieChart, Pie, Cell } from "recharts"

export function Home() {
  const spendingData = [
    { name: "Food & Dining", value: 8400, color: "#4F46E5", percent: 24 },
    { name: "Transport", value: 4200, color: "#10B981", percent: 12 },
    { name: "Entertainment", value: 6100, color: "#F59E0B", percent: 18 },
    { name: "Others", value: 15500, color: "#9CA3AF", percent: 46 },
  ]

  const quickActions = [
    { icon: Plus, label: "Add Expense" },
    { icon: ArrowRightLeft, label: "Transfer" },
    { icon: Target, label: "Goals" },
    { icon: FileText, label: "Reports" },
  ]

  const transactions = [
    {
      id: 1,
      merchant: "Swiggy",
      category: "Food & Dining",
      icon: Coffee,
      color: "bg-indigo-100 text-indigo-600",
      amount: -450,
      date: "Today, 1:20 PM",
    },
    {
      id: 2,
      merchant: "Uber",
      category: "Transport",
      icon: Bus,
      color: "bg-emerald-100 text-emerald-600",
      amount: -290,
      date: "Today, 9:45 AM",
    },
    {
      id: 3,
      merchant: "Salary",
      category: "Income",
      icon: Plus,
      color: "bg-gray-100 text-gray-900",
      amount: 82000,
      date: "Apr 1, 10:00 AM",
    },
  ]

  return (
    <div className="flex flex-col p-6 space-y-8">
      {/* Header & Balance Card */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <div>
            <h1 className="text-[18px] font-semibold text-gray-600">
              Good morning, Aryan 👋
            </h1>
            <p className="text-[14px] text-gray-400 font-medium">April 2026</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-[24px] p-6 text-white relative shadow-lg">
          <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150&h=150" 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-[12px] font-medium text-indigo-100 mb-1">Total Balance</p>
          <h2 className="text-[32px] font-bold tabular-nums mb-6">₹1,24,500</h2>
          
          <div className="flex gap-6">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
              <ArrowUpRight size={14} className="text-emerald-300" />
              <span className="text-[12px] font-medium text-emerald-100">Income ₹82,000</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
              <ArrowDownRight size={14} className="text-red-300" />
              <span className="text-[12px] font-medium text-red-100">Spent ₹34,200</span>
            </div>
          </div>
        </div>
      </section>

      {/* Spending Ring */}
      <section>
        <h3 className="text-[18px] font-semibold text-gray-900 mb-4">
          This month's spending
        </h3>
        <div className="flex flex-col items-center">
          <div className="w-[180px] h-[180px] relative">
            <PieChart width={180} height={180}>
              <Pie
                data={spendingData}
                innerRadius={65}
                outerRadius={85}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {spendingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[20px] font-bold text-gray-900">₹34,200</span>
              <span className="text-[12px] text-gray-500">Total spent</span>
            </div>
          </div>

          <div className="w-full mt-6 space-y-3">
            {spendingData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-[14px]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600 font-medium">{item.name}</span>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="font-bold text-gray-900 tabular-nums">
                    ₹{item.value.toLocaleString()}
                  </span>
                  <span className="text-gray-400 w-8 text-right font-medium">
                    {item.percent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <div className="flex justify-between gap-4">
          {quickActions.map((action) => (
            <button key={action.label} className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-[16px] bg-indigo-50 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 transition-colors">
                <action.icon size={24} strokeWidth={2} />
              </div>
              <span className="text-[12px] font-medium text-gray-600 text-center leading-tight">
                {action.label.replace(" ", "\n")}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Recent Transactions */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-[18px] font-semibold text-gray-900">Recent</h3>
          <Link to="/transactions" className="text-[14px] font-semibold text-indigo-600">
            See all
          </Link>
        </div>
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${tx.color}`}>
                <tx.icon size={20} />
              </div>
              <div className="flex-1">
                <p className="text-[16px] font-semibold text-gray-900">{tx.merchant}</p>
                <p className="text-[12px] text-gray-500 font-medium">{tx.category}</p>
              </div>
              <div className="text-right">
                <p className={`text-[16px] font-bold tabular-nums ${tx.amount < 0 ? 'text-gray-900' : 'text-emerald-500'}`}>
                  {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString()}
                </p>
                <p className="text-[12px] text-gray-400 font-medium">{tx.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Flo Score Teaser */}
      <section>
        <Link to="/flo-score" className="block w-full bg-indigo-50 rounded-[20px] p-5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[14px] font-semibold text-indigo-900 mb-1">Your Flo Score this week</p>
              <div className="flex items-center gap-3">
                <span className="text-[32px] font-bold text-indigo-600 tabular-nums leading-none">74</span>
                <span className="text-[12px] font-medium text-indigo-700/80 mt-1">/100</span>
              </div>
            </div>
            <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[12px] font-bold">
              Doing well 🌿
            </div>
          </div>
          
          <div className="h-2 w-full bg-indigo-200/50 rounded-full mb-4 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "74%" }}
              className="h-full bg-indigo-600 rounded-full"
            />
          </div>
          
          <p className="text-[14px] font-semibold text-indigo-600 flex items-center gap-1">
            View full breakdown <ArrowRightLeft size={14} className="rotate-45" />
          </p>
        </Link>
      </section>
    </div>
  )
}
