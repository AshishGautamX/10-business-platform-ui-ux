import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Umbrella, Laptop, Target, CheckCircle2 } from "lucide-react"
import { Button } from "../components/ui/Button"

export function Goals() {
  const [completed, setCompleted] = useState(false)

  const goals = [
    {
      id: 1,
      title: "Emergency Fund",
      saved: 19000,
      target: 50000,
      percent: 38,
      date: "Due Dec 2026",
      icon: Umbrella,
      color: "indigo",
    },
    {
      id: 2,
      title: "New MacBook",
      saved: 73200,
      target: 120000,
      percent: 61,
      date: "Due June 2026",
      icon: Laptop,
      color: "emerald",
    },
  ]

  return (
    <div className="p-6 pb-24 bg-gray-50/50 min-h-full">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-[28px] font-bold text-gray-900">My Goals</h1>
        <Button variant="ghost" size="sm" className="text-indigo-600 bg-indigo-50 hover:bg-indigo-100 gap-2 h-10 px-4 rounded-[12px]">
          <Plus size={18} /> New
        </Button>
      </div>

      <div className="space-y-4 mb-8">
        {goals.map((g) => (
          <motion.div
            key={g.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-5 rounded-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-gray-100"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${g.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'}`}>
                  <g.icon size={20} />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-gray-900">{g.title}</h3>
                  <p className="text-[12px] text-gray-400 font-medium">{g.date}</p>
                </div>
              </div>
            </div>

            <div className="mb-2 flex justify-between items-end">
              <p className="text-[14px] font-medium text-gray-500">
                <strong className="text-gray-900">₹{g.saved.toLocaleString()}</strong> saved of ₹{g.target.toLocaleString()}
              </p>
              <span className={`text-[12px] font-bold ${g.color === 'indigo' ? 'text-indigo-600' : 'text-emerald-600'}`}>{g.percent}%</span>
            </div>

            <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${g.color === 'indigo' ? 'bg-indigo-500' : 'bg-emerald-500'}`}
                style={{ width: `${g.percent}%` }}
              />
            </div>
          </motion.div>
        ))}

        <button className="w-full border-2 border-dashed border-gray-200 rounded-[20px] p-6 flex flex-col items-center justify-center text-gray-500 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all group">
          <div className="w-12 h-12 rounded-full bg-gray-100 group-hover:bg-indigo-100 flex items-center justify-center mb-3">
            <Plus size={24} className="text-gray-400 group-hover:text-indigo-600" />
          </div>
          <p className="text-[16px] font-semibold text-gray-900 mb-1">Start a new goal</p>
          <p className="text-[14px] text-gray-400 font-medium">Save for what matters</p>
        </button>
      </div>

      <div>
        <h3 className="text-[18px] font-bold text-gray-900 mb-4">This Week's Challenge</h3>
        
        <div className="bg-amber-50 rounded-[20px] p-5 border border-amber-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/40 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          
          <div className="flex items-start gap-4 mb-6 relative z-10">
            <div className="w-12 h-12 rounded-[14px] bg-white shadow-sm flex items-center justify-center shrink-0 text-amber-500">
              <Target size={24} />
            </div>
            <div>
              <h4 className="text-[16px] font-bold text-amber-900 mb-1">No-spend weekend 🎯</h4>
              <p className="text-[14px] text-amber-700/80 font-medium">
                Avoid non-essential spending Sat–Sun
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center mb-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[14px] ${completed ? 'bg-amber-500 text-white' : 'bg-white text-amber-500 shadow-sm'}`}>
                {completed ? <CheckCircle2 size={16} /> : "1"}
              </div>
              <div className="w-8 h-2 bg-amber-200/50 rounded-full" />
              <div className="w-8 h-8 rounded-full bg-white/50 border border-amber-200 flex items-center justify-center text-amber-600/50 font-bold text-[14px]">
                2
              </div>
            </div>
            <span className="text-[14px] font-bold text-amber-900">Day 1 of 2</span>
          </div>

          <Button 
            onClick={() => setCompleted(true)}
            disabled={completed}
            className={`w-full relative z-10 transition-colors h-[48px] ${completed ? 'bg-amber-500 text-white' : 'bg-white text-amber-600 hover:bg-amber-100'}`}
          >
            {completed ? "Completed for today!" : "Mark today complete"}
          </Button>
        </div>
      </div>
    </div>
  )
}
