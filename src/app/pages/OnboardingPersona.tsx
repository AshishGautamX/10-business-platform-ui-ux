import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "../components/ui/Button"
import { Briefcase, PenTool, LayoutDashboard, CheckCircle2 } from "lucide-react"
import { cn } from "../lib/utils"

export function OnboardingPersona() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string | null>(null)

  const options = [
    {
      id: "salaried",
      title: "Salaried",
      desc: "Fixed monthly income",
      icon: Briefcase,
    },
    {
      id: "freelance",
      title: "Freelance",
      desc: "Project-based or variable",
      icon: PenTool,
    },
    {
      id: "mixed",
      title: "Mixed",
      desc: "Both salary and side income",
      icon: LayoutDashboard,
    },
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
        <h2 className="text-[28px] font-bold text-gray-900 mb-8 leading-tight">
          How do you earn?
        </h2>

        <div className="space-y-4">
          {options.map((opt, i) => {
            const isSelected = selected === opt.id
            return (
              <motion.button
                key={opt.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                onClick={() => setSelected(opt.id)}
                className={cn(
                  "w-full text-left p-5 rounded-[20px] border-2 transition-all flex items-center justify-between",
                  isSelected
                    ? "border-indigo-600 bg-indigo-50"
                    : "border-gray-100 bg-white hover:border-gray-200"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0",
                    isSelected ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-500"
                  )}>
                    <opt.icon size={24} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className={cn(
                      "text-[18px] font-semibold mb-1",
                      isSelected ? "text-indigo-900" : "text-gray-900"
                    )}>
                      {opt.title}
                    </h3>
                    <p className={cn(
                      "text-[14px]",
                      isSelected ? "text-indigo-700/80" : "text-gray-500"
                    )}>
                      {opt.desc}
                    </p>
                  </div>
                </div>
                {isSelected && (
                  <CheckCircle2 size={24} className="text-indigo-600 fill-indigo-100" />
                )}
              </motion.button>
            )
          })}
        </div>
      </div>

      <div className="pb-8 space-y-4">
        <div className="flex justify-center mb-6">
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-gray-200" />
            <div className="w-2 h-2 rounded-full bg-indigo-600" />
            <div className="w-2 h-2 rounded-full bg-gray-200" />
          </div>
        </div>
        <Button
          onClick={() => navigate("/onboarding/setup")}
          disabled={!selected}
          className="w-full h-[56px] text-[16px]"
        >
          Continue
        </Button>
      </div>
    </motion.div>
  )
}
