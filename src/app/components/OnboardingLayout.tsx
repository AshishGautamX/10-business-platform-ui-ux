import { Outlet } from "react-router-dom"

export function OnboardingLayout() {
  return (
    <div className="min-h-screen w-full bg-pace-bg p-0 md:p-6">
      <div className="mx-auto flex w-full max-w-[1120px] items-stretch gap-0 overflow-hidden bg-pace-surface md:rounded-[28px] md:border md:border-pace-border md:shadow-[0_10px_30px_rgba(31,26,22,0.08)]">
        <aside className="hidden w-[360px] flex-col justify-between border-r border-pace-border bg-[#fff3e8] p-8 md:flex">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-pace-muted">Pace</p>
            <h1 className="mt-3 text-[36px] font-bold leading-[1.1] text-pace-ink">
              Weekly money habits that actually stick.
            </h1>
            <p className="mt-4 text-[15px] font-medium leading-relaxed text-pace-muted">
              Built for salary months, freelance months, and everything in between.
            </p>
          </div>
          <div className="rounded-2xl border border-pace-border bg-pace-surface p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-pace-muted">
              Product angle
            </p>
            <p className="mt-2 text-[14px] font-semibold leading-relaxed text-pace-ink">
              Insight to mission to progress to goal impact.
            </p>
          </div>
        </aside>
        <div className="flex min-h-screen flex-1 overflow-y-auto hide-scrollbar md:min-h-[calc(100vh-3rem)]">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
