import { Outlet } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner"
import { Navbar } from "./Navbar"

export default function Layout() {
  return (
    <div className="flex min-h-svh flex-col items-center p-10">
      <Toaster />
      <Navbar />
      <main className="flex w-full flex-1 items-center justify-center">
        <Outlet />
      </main>
    </div>
  )
}
