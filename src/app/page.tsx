"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Will naturally redirect to /login or /dashboard via AuthGuard if placed inside DashboardLayout,
    // or we just push to dashboard and let the layout handle auth.
    router.push("/dashboard")
  }, [router])

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
    </div>
  )
}
