"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type Role = "MANAGER" | "STORE_KEEPER"

export interface User {
  id: string
  email: string
  name: string
  role: Role
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check localStorage payload
    const storedUser = localStorage.getItem("slooze_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string) => {
    // Mocking an API call
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        let loggedUser: User | null = null
        if (email.includes("manager")) {
          loggedUser = {
            id: "1",
            email,
            name: "Alexander (Manager)",
            role: "MANAGER",
          }
        } else if (email.includes("store")) {
          loggedUser = {
            id: "2",
            email,
            name: "Sarah (Store Keeper)",
            role: "STORE_KEEPER",
          }
        }

        if (loggedUser) {
          localStorage.setItem("slooze_user", JSON.stringify(loggedUser))
          setUser(loggedUser)
          resolve()
        } else {
          reject(new Error("Invalid mock credentials. Try manager@slooze.com or storekeeper@slooze.com"))
        }
      }, 800)
    })
  }

  const logout = () => {
    localStorage.removeItem("slooze_user")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
