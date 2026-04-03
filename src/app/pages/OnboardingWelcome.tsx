import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/Button"
import { Wallet } from "lucide-react"

export function OnboardingWelcome() {
  const navigate = useNavigate()

  return (
    <div className="h-full flex flex-col justify-between p-6 bg-gradient-to-b from-indigo-700 via-indigo-600 to-sky-500 text-white">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-48 h-48 bg-white/20 rounded-[40px] flex items-center justify-center mb-12 shadow-[0_20px_40px_rgba(15,23,42,0.35)] border border-white/35 backdrop-blur-md">
          <Wallet size={80} strokeWidth={1.5} className="text-white" />
        </div>

        <h1 className="text-[28px] font-bold text-center leading-tight mb-4 text-white">
          Your money, finally making sense
        </h1>
        <p className="text-center text-white/90 text-[16px] max-w-[280px]">
          Flo helps you see where your money goes - without the overwhelm.
        </p>
      </div>

      <div className="pb-8 space-y-4">
        <Button
          onClick={() => navigate("/onboarding/features")}
          className="bg-white hover:bg-indigo-50 text-indigo-800 shadow-lg w-full h-[56px] text-[16px]"
        >
          Get Started
        </Button>
        <p className="text-center text-sm font-medium text-white/90">
          Already have an account? <span className="underline cursor-pointer">Sign in</span>
        </p>
      </div>
    </div>
  )
}
