import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "../components/ui/Button"
import { ArrowRight, IndianRupee, PieChart } from "lucide-react"

export function OnboardingSetup() {
  const navigate = useNavigate()
  const [salary, setSalary] = useState<string>("80000")

  const numericSalary = parseInt(salary.replace(/\D/g, "") || "0", 10)
  const needs = Math.round(numericSalary * 0.5)
  const wants = Math.round(numericSalary * 0.3)
  const savings = Math.round(numericSalary * 0.2)

  const formatRupee = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(num)
  }

  const splits = [
    { label: "Needs", percent: 50, amount: needs, color: "bg-indigo-600", text: "text-indigo-900" },
    { label: "Wants", percent: 30, amount: wants, color: "bg-amber-500", text: "text-amber-900" },
    { label: "Savings", percent: 20, amount: savings, color: "bg-emerald-500", text: "text-emerald-900" },
  ]

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "-100%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="h-full flex flex-col p-6 bg-white"
    >
      <div className="flex-1 mt-12">
        <h2 className="text-[28px] font-bold text-gray-900 mb-2 leading-tight">
          Set your budget
        </h2>
        <p className="text-[16px] text-gray-500 mb-8">
          Enter your monthly take-home salary
        </p>

        <div className="relative mb-12">
          <div className="flex items-center justify-center text-[48px] font-bold text-indigo-600 w-full bg-indigo-50/50 rounded-[24px] py-8 border-2 border-indigo-100">
            <span className="text-indigo-400 mr-2">₹</span>
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="bg-transparent border-none outline-none text-center w-[200px] text-indigo-600 tabular-nums placeholder:text-indigo-200"
              placeholder="0"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-semibold flex items-center gap-2">
              <PieChart size={18} className="text-gray-400" />
              Suggested 50/30/20 split
            </h3>
          </div>

          <div className="flex gap-2 mb-6">
            <div className="h-2 rounded-full bg-indigo-600 flex-[5]" />
            <div className="h-2 rounded-full bg-amber-500 flex-[3]" />
            <div className="h-2 rounded-full bg-emerald-500 flex-[2]" />
          </div>

          <div className="grid grid-cols-1 gap-3">
            {splits.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                className="flex items-center justify-between p-4 rounded-[16px] bg-gray-50 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${s.color}`} />
                  <div>
                    <span className="text-[14px] font-semibold text-gray-900 block">
                      {s.label}
                    </span>
                    <span className="text-[12px] text-gray-500 font-medium">
                      {s.percent}%
                    </span>
                  </div>
                </div>
                <div className="text-[16px] font-bold tabular-nums text-gray-900">
                  {formatRupee(s.amount)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="pb-8 space-y-4">
        <div className="flex justify-center mb-6">
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-gray-200" />
            <div className="w-2 h-2 rounded-full bg-gray-200" />
            <div className="w-2 h-2 rounded-full bg-indigo-600" />
          </div>
        </div>
        <Button
          onClick={() => navigate("/home")}
          className="w-full h-[56px] text-[16px] gap-2"
        >
          Start tracking <ArrowRight size={20} />
        </Button>
      </div>
    </motion.div>
  )
}
