import { RouterProvider } from "react-router-dom"
import { router } from "./routes"

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-pace-bg">
      <RouterProvider router={router} />
    </div>
  )
}
