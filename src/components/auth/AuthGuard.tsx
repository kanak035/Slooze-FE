"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth, Role } from "../providers/auth-provider"

interface AuthGuardProps {
  children: React.ReactNode
  allowedRoles?: Role[]
}

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isLoading && mounted) {
      if (!user) {
        router.push("/login")
      } else if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Fallback for store keeper trying to access dashboard
        router.push("/products")
      } else if (pathname === "/") {
        if (user.role === "MANAGER") {
          router.push("/dashboard")
        } else {
          router.push("/products")
        }
      }
    }
  }, [user, isLoading, router, allowedRoles, mounted, pathname])

  if (!mounted || isLoading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return null
  }

  return <>{children}</>
}
