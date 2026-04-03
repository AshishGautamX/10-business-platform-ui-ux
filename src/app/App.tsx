import { RouterProvider } from "react-router-dom"
import { router } from "./routes"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <RouterProvider router={router} />
    </div>
  )
}
