import { Outlet } from "react-router-dom"

export function OnboardingLayout() {
  return (
    <div className="w-full max-w-[390px] h-[844px] max-h-[calc(100vh-2rem)] bg-white mx-auto sm:border border-gray-200 sm:rounded-[40px] shadow-2xl overflow-hidden relative font-sans flex flex-col text-gray-900">
      <div className="flex-1 overflow-y-auto hide-scrollbar bg-white relative">
        <Outlet />
      </div>
    </div>
  )
}
