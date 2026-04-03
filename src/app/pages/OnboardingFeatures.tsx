import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "../components/ui/Button"
import { Eye, Target, Sparkles, ChevronRight } from "lucide-react"

export function OnboardingFeatures() {
  const navigate = useNavigate()

  const features = [
    {
      icon: Eye,
      title: "See your full picture",
      desc: "All your accounts and spending in one single view.",
    },
    {
      icon: Target,
      title: "Track goals effortlessly",
      desc: "Set targets and watch your progress grow automatically.",
    },
    {
      icon: Sparkles,
      title: "Understand your habits",
      desc: "Personalized insights that help you spend smarter.",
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
          Master your money
        </h2>

        <div className="space-y-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-start gap-4 p-4 rounded-[20px] bg-gray-50 border border-gray-100"
            >
              <div className="w-10 h-10 rounded-[12px] bg-indigo-50 flex items-center justify-center shrink-0 text-indigo-600">
                <f.icon size={20} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-[18px] font-semibold text-gray-900 mb-1">
                  {f.title}
                </h3>
                <p className="text-[14px] text-gray-500 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="pb-8 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-indigo-600" />
          <div className="w-2 h-2 rounded-full bg-gray-200" />
          <div className="w-2 h-2 rounded-full bg-gray-200" />
        </div>
        <Button
          onClick={() => navigate("/onboarding/persona")}
          className="w-auto px-6 gap-2"
        >
          Next <ChevronRight size={18} />
        </Button>
      </div>
    </motion.div>
  )
}
