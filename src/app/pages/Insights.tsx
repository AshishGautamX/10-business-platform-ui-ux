import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown, MessageCircle, ArrowRight, Lightbulb } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { Button } from "../components/ui/Button"

const categoryData = [
  { name: "Food", amount: 8400, color: "#4F46E5", percent: "24%" },
  { name: "Others", amount: 6200, color: "#9CA3AF", percent: "18%" },
  { name: "Ent.", amount: 6100, color: "#F59E0B", percent: "18%" },
  { name: "Trans.", amount: 4200, color: "#10B981", percent: "12%" },
  { name: "Bills", amount: 3500, color: "#EF4444", percent: "10%" },
]

const heatmapData = [
  { day: "Mon", intensity: 1 },
  { day: "Tue", intensity: 2 },
  { day: "Wed", intensity: 1 },
  { day: "Thu", intensity: 3 },
  { day: "Fri", intensity: 4 },
  { day: "Sat", intensity: 5 },
  { day: "Sun", intensity: 4 },
]

const monthlyTrendData = [
  { month: "Jan", spend: 45000, active: false },
  { month: "Feb", spend: 42000, active: false },
  { month: "Mar", spend: 48000, active: false },
  { month: "Apr", spend: 34200, active: true },
]

export function Insights() {
  const [month, setMonth] = useState("April 2026")

  return (
    <div className="p-6 pb-24 bg-white min-h-full">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-[28px] font-bold text-gray-900">Insights</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-full text-[14px] font-semibold text-gray-700 transition-colors">
          {month} <ChevronDown size={16} />
        </button>
      </div>

      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-[24px] p-6 text-white mb-8 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[20px]">💡</span>
          <h3 className="text-[16px] font-semibold text-indigo-50">Your biggest spend this month</h3>
        </div>
        <p className="text-[24px] font-bold mb-1">Food & Dining</p>
        <p className="text-[32px] font-bold tabular-nums mb-4">₹8,400</p>
        <div className="inline-block bg-white/20 px-3 py-1.5 rounded-[8px] text-[14px] font-medium text-indigo-50 backdrop-blur-sm">
          <span className="text-white font-bold mr-1">↑ 18%</span> more than March
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-[18px] font-bold text-gray-900 mb-6">Category breakdown</h3>
        <div className="space-y-4">
          {categoryData.map((item, i) => (
            <div key={item.name}>
              <div className="flex justify-between text-[14px] font-semibold text-gray-900 mb-2">
                <span>{item.name}</span>
                <span className="tabular-nums">₹{item.amount.toLocaleString()}</span>
              </div>
              <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: item.percent }}
                  transition={{ delay: 0.1 * i, duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-[18px] font-bold text-gray-900 mb-6">When do you spend most?</h3>
        <div className="flex justify-between gap-2">
          {heatmapData.map((d, i) => (
            <div key={d.day} className="flex flex-col items-center gap-3 flex-1">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={`w-full aspect-square rounded-[10px] ${
                  d.intensity === 1 ? 'bg-indigo-50' :
                  d.intensity === 2 ? 'bg-indigo-100' :
                  d.intensity === 3 ? 'bg-indigo-300' :
                  d.intensity === 4 ? 'bg-indigo-500' :
                  'bg-indigo-600'
                }`}
              />
              <span className="text-[12px] font-medium text-gray-400">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-[20px] p-5 mb-10 shadow-[0_2px_12px_rgba(0,0,0,0.04)] relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500" />
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center shrink-0 text-amber-500 text-[20px]">
            💬
          </div>
          <div>
            <h4 className="text-[16px] font-bold text-gray-900 mb-1 flex items-center gap-2">
              Flo Tip
            </h4>
            <p className="text-[14px] text-gray-500 font-medium leading-relaxed mb-4">
              You tend to overspend on weekends. Try setting a ₹1,500 weekend budget.
            </p>
            <button className="text-[14px] font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group">
              Set limit <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-[18px] font-bold text-gray-900 mb-6">Monthly spending trend</h3>
        <div className="h-[180px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyTrendData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} dy={10} />
              <YAxis hide />
              <Bar dataKey="spend" radius={[6, 6, 0, 0]} maxBarSize={40}>
                {monthlyTrendData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.active ? '#4F46E5' : '#F3F4F6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
