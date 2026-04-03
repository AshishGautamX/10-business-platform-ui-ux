import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { ChevronLeft, Info, Lightbulb, TrendingUp } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"

const chartData = [
  { week: "W1", score: 58 },
  { week: "W2", score: 65 },
  { week: "W3", score: 70 },
  { week: "W4", score: 74 },
]

export function FloScore() {
  const navigate = useNavigate()

  return (
    <div className="p-6 pb-24 bg-white min-h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} className="text-gray-900" />
        </button>
        <div className="text-center">
          <h1 className="text-[18px] font-bold text-gray-900">Your Flo Score</h1>
          <p className="text-[12px] text-gray-400 font-medium">Mar 31 – Apr 6</p>
        </div>
        <button className="p-2 -mr-2 rounded-full hover:bg-gray-100">
          <Info size={20} className="text-gray-400" />
        </button>
      </div>

      <div className="flex flex-col items-center mb-10">
        <div className="relative w-[200px] h-[200px] flex items-center justify-center mb-6">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="#F3F4F6"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <motion.circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="#4F46E5"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray="534"
              initial={{ strokeDashoffset: 534 }}
              animate={{ strokeDashoffset: 534 - (534 * 74) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[56px] font-bold text-indigo-600 leading-none tabular-nums"
            >
              74
            </motion.span>
          </div>
        </div>
        
        <div className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-[14px] font-bold mb-2 inline-flex items-center gap-2">
          Doing well <span className="text-[16px]">🌿</span>
        </div>
        <p className="text-[14px] text-gray-500 font-medium text-center max-w-[240px]">
          You're on track. Small wins are adding up.
        </p>
      </div>

      <div className="space-y-4 mb-10">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-gray-900">Spending control</span>
          <div className="flex-1 mx-4 h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "70%" }}
              className="h-full bg-indigo-500 rounded-full" 
            />
          </div>
          <span className="text-[14px] font-bold text-gray-900 tabular-nums w-8 text-right">7/10</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-gray-900">Savings habit</span>
          <div className="flex-1 mx-4 h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "80%" }}
              className="h-full bg-emerald-500 rounded-full" 
            />
          </div>
          <span className="text-[14px] font-bold text-gray-900 tabular-nums w-8 text-right">8/10</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-gray-900">Goal progress</span>
          <div className="flex-1 mx-4 h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "60%" }}
              className="h-full bg-amber-500 rounded-full" 
            />
          </div>
          <span className="text-[14px] font-bold text-gray-900 tabular-nums w-8 text-right">6/10</span>
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-[16px] font-bold text-gray-900 mb-6">Last 4 weeks</h3>
        <div className="h-[160px] w-full -ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} dy={10} />
              <YAxis domain={[40, 100]} hide />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#4F46E5" 
                strokeWidth={3} 
                dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#4F46E5' }} 
                activeDot={{ r: 6, fill: '#4F46E5' }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-indigo-50 p-5 rounded-[20px] mb-10 flex gap-4">
        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
          <Lightbulb size={20} />
        </div>
        <div>
          <p className="text-[14px] text-indigo-900 font-medium mb-2 leading-relaxed">
            You spent 12% less on dining this week. Keep it up!
          </p>
          <Link to="/insights" className="text-[12px] font-bold text-indigo-600 flex items-center gap-1 hover:underline">
            See all insights <ChevronLeft size={14} className="rotate-180" />
          </Link>
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-y-2 gap-x-4 pt-6 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <span className="text-[14px]">🔴</span>
          <span className="text-[12px] text-gray-500 font-medium">0–40 Needs attention</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[14px]">🟡</span>
          <span className="text-[12px] text-gray-500 font-medium">41–60 Getting there</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[14px]">🟢</span>
          <span className="text-[12px] text-gray-500 font-medium">61–80 Doing well</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[14px]">🌟</span>
          <span className="text-[12px] text-gray-500 font-medium">81–100 Excellent</span>
        </div>
      </div>
    </div>
  )
}
