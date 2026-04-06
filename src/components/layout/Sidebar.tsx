"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, PackageSearch, PackagePlus } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "../providers/auth-provider"

export function Sidebar() {
  const pathname = usePathname()
  const { user } = useAuth()

  if (!user) return null

  // Role-Based Menu Restriction Logic
  const navItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      roles: ["MANAGER"],
    },
    {
      title: "All Products",
      href: "/products",
      icon: PackageSearch,
      roles: ["MANAGER", "STORE_KEEPER"],
    },
    {
      title: "Add Product",
      href: "/products/add",
      icon: PackagePlus,
      roles: ["MANAGER", "STORE_KEEPER"],
    },
  ]

  const filteredNavItems = navItems.filter((item) => item.roles.includes(user.role))

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card/50 backdrop-blur-xl transition-transform sm:translate-x-0">
      <div className="flex h-full flex-col overflow-y-auto px-4 py-8">
        <div className="mb-10 flex items-center justify-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg">
              <span className="text-xl font-bold">S</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-foreground">Slooze<span className="text-primary">.</span></span>
          </Link>
        </div>

        <ul className="space-y-2 font-medium">
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname.startsWith(item.href)

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center rounded-xl p-3 px-4 transition-all duration-300",
                    isActive
                      ? "bg-primary/10 text-primary shadow-sm"
                      : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                  )}
                >
                  <Icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", isActive && "text-primary")} />
                  <span className="ml-3">{item.title}</span>
                </Link>
              </li>
            )
          })}
        </ul>
        
        <div className="mt-auto rounded-xl bg-secondary/50 p-4">
          <p className="text-xs font-semibold text-muted-foreground">Logged in as:</p>
          <p className="truncate text-sm font-bold text-foreground">{user.name}</p>
          <div className="mt-2 inline-flex items-center rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-semibold text-primary">
            {user.role}
          </div>
        </div>
      </div>
    </aside>
  )
}
