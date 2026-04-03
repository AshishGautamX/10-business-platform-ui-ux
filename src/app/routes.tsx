import { createBrowserRouter } from "react-router-dom"
import { MobileLayout } from "./components/MobileLayout"
import { OnboardingLayout } from "./components/OnboardingLayout"
import { OnboardingWelcome } from "./pages/OnboardingWelcome"
import { OnboardingFeatures } from "./pages/OnboardingFeatures"
import { OnboardingPersona } from "./pages/OnboardingPersona"
import { OnboardingSetup } from "./pages/OnboardingSetup"
import { Home } from "./pages/Home"
import { Transactions } from "./pages/Transactions"
import { Goals } from "./pages/Goals"
import { FloScore } from "./pages/FloScore"
import { Insights } from "./pages/Insights"
import { Profile } from "./pages/Profile"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <OnboardingLayout />,
    children: [
      { index: true, element: <OnboardingWelcome /> },
    ],
  },
  {
    path: "/onboarding",
    element: <OnboardingLayout />,
    children: [
      { path: "welcome", element: <OnboardingWelcome /> },
      { path: "features", element: <OnboardingFeatures /> },
      { path: "persona", element: <OnboardingPersona /> },
      { path: "setup", element: <OnboardingSetup /> },
    ],
  },
  {
    element: <MobileLayout />,
    children: [
      { path: "home", element: <Home /> },
      { path: "transactions", element: <Transactions /> },
      { path: "goals", element: <Goals /> },
      { path: "insights", element: <Insights /> },
      { path: "profile", element: <Profile /> },
      { path: "flo-score", element: <FloScore /> },
    ],
  },
])
