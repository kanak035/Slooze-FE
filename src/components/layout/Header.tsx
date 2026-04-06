"use client"

import { useTheme } from "next-themes"
import { Moon, Sun, LogOut } from "lucide-react"
import { useAuth } from "../providers/auth-provider"

export function Header() {
  const { setTheme, theme } = useTheme()
  const { logout } = useAuth()

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-end border-b border-border bg-background/80 px-6 backdrop-blur-lg">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition-all hover:bg-secondary/80 hover:scale-105"
        >
          <Sun className="h-5 w-5 dark:hidden" />
          <Moon className="hidden h-5 w-5 dark:block" />
          <span className="sr-only">Toggle theme</span>
        </button>

        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-all hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 hover:scale-105"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  )
}
