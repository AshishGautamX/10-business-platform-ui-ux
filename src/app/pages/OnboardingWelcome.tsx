import { useNavigate } from "react-router-dom"
import { Compass, Wallet } from "lucide-react"
import { Button } from "../components/ui/Button"

export function OnboardingWelcome() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen w-full flex-col justify-between bg-pace-surface p-6 sm:p-10">
      <div className="mx-auto flex w-full max-w-[560px] flex-1 flex-col justify-center">
        <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-pace-border bg-pace-primary-soft px-3 py-1">
          <Compass size={14} className="text-pace-primary-strong" />
          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-primary-strong">
            Pace Onboarding
          </span>
        </div>

        <div className="mb-7 grid grid-cols-2 gap-3 rounded-3xl border border-pace-border bg-[#fff3e8] p-4">
          <div className="rounded-2xl border border-pace-border bg-pace-surface p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">This week</p>
            <p className="mt-2 text-[20px] font-bold text-pace-ink">1 Mission</p>
            <p className="mt-1 text-[13px] font-semibold text-pace-muted">Weekend spend cap</p>
          </div>
          <div className="rounded-2xl border border-pace-border bg-pace-surface p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-pace-muted">Flow</p>
              <Wallet size={18} className="text-pace-primary" />
            </div>
            <p className="mt-2 text-[20px] font-bold text-pace-ink">INR 8,200</p>
            <p className="mt-1 text-[13px] font-semibold text-pace-muted">Safe this week</p>
          </div>
        </div>

        <h1 className="text-[34px] font-bold leading-[1.05] text-pace-ink sm:text-[42px]">
          Money habits that move at your pace.
        </h1>
        <p className="mt-4 max-w-[520px] text-[16px] font-medium leading-relaxed text-pace-muted">
          Pace helps early-career professionals with salary, freelance, or mixed income build weekly money habits
          without getting buried in dashboards.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[560px] space-y-3 pb-4">
        <Button onClick={() => navigate("/onboarding/features")} className="h-[54px] text-[15px]">
          Get Started
        </Button>
        <p className="text-center text-sm font-semibold text-pace-muted">
          Already have an account? <span className="cursor-pointer text-pace-primary-strong">Sign in</span>
        </p>
      </div>
    </div>
  )
}
