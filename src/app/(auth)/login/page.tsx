/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/providers/auth-provider"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [error, setError] = useState<string | null>(null)
  
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  const { formState: { isSubmitting } } = form

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setError(null)
      await login(data.email)
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message || "Failed to login")
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Visual Section */}
      <div className="hidden w-1/2 flex-col items-center justify-center bg-zinc-950 p-10 lg:flex dark:bg-zinc-900 border-r border-border">
        <div className="relative flex h-full w-full flex-col justify-between rounded-3xl bg-gradient-to-br from-primary/20 via-blue-900/40 to-indigo-900/20 p-12 overflow-hidden">
          <div className="absolute inset-0 bg-transparent bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
          
          <div className="z-10 flex items-center gap-3">
             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-500 text-white shadow-xl">
              <span className="text-2xl font-bold">S</span>
            </div>
            <span className="text-3xl font-bold tracking-tight text-white">Slooze<span className="text-primary">.</span></span>
          </div>

          <div className="z-10 space-y-6 animate-fade-in">
            <h1 className="text-5xl font-bold leading-tight text-white">
              Commodities <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">Management</span> <br />
              Platform
            </h1>
            <p className="text-lg text-zinc-300 max-w-md">
              Streamline your supply chain. Access real-time insights, manage products, and optimize global trade from one secure dashboard.
            </p>
          </div>
          
          <div className="z-10">
            <p className="text-sm font-medium text-zinc-400">© 2026 Slooze Inc. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex w-full flex-col justify-center px-8 lg:w-1/2 xl:px-24 bg-card text-card-foreground">
        <div className="mx-auto w-full max-w-md space-y-8 animate-slide-down">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Please sign in to your verified account.
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold tracking-wide">Email address</label>
                <input
                  {...form.register("email")}
                  type="email"
                  placeholder="manager@slooze.com / storekeeper@slooze.com"
                  className="w-full rounded-xl border bg-input/50 px-4 py-3 pb-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border/80"
                />
                {form.formState.errors.email && (
                  <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold tracking-wide">Password</label>
                <input
                  {...form.register("password")}
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border bg-input/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border/80"
                />
                {form.formState.errors.password && (
                  <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
                )}
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-destructive/15 p-3 text-sm text-destructive font-medium border border-destructive/20 animate-fade-in">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full overflow-hidden rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-95 disabled:opacity-70 disabled:active:scale-100"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent"></div>
                </div>
              ) : (
                <span>Sign in</span>
              )}
            </button>
          </form>

          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 mt-8 flex flex-col gap-2">
            <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Demo Accounts</h4>
            <div className="flex justify-between items-center text-sm">
              <span className="font-semibold text-foreground">manager@slooze.com</span>
              <span className="text-muted-foreground text-xs bg-background px-2 py-1 rounded-md shadow-sm border">Pwd: any</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="font-semibold text-foreground">storekeeper@slooze.com</span>
              <span className="text-muted-foreground text-xs bg-background px-2 py-1 rounded-md shadow-sm border">Pwd: any</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
