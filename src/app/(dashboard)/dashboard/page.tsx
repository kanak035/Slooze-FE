"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { Package, TrendingUp, DollarSign, Activity } from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuth()

  const stats = [
    { title: "Total Commodities", value: "2,543", change: "+12.5%", icon: Package },
    { title: "Active Shipments", value: "84", change: "+4.2%", icon: TrendingUp },
    { title: "Market Value", value: "$4.2M", change: "+1.2%", icon: DollarSign },
    { title: "System Alerts", value: "3", change: "-2", icon: Activity },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Manager Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.name}. Here is what&apos;s happening today.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/5 transition-transform group-hover:scale-150"></div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">{stat.title}</span>
              <div className="rounded-xl bg-primary/10 p-2.5 text-primary shadow-sm">
                <stat.icon className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold">{stat.value}</span>
              <span className="text-sm font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="mb-4 font-semibold">Recent Movements</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-border/50 p-4 transition-colors hover:bg-secondary/50">
                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-blue-500/10 p-2 text-blue-500">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium">Premium Arabica</p>
                    <p className="text-xs text-muted-foreground">In Transit to EU Hub</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">+500 Units</p>
                  <p className="text-xs text-muted-foreground">2 hrs ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="mb-4 font-semibold">System Capacity</h3>
          <div className="flex h-[280px] w-full flex-col items-center justify-center rounded-xl bg-secondary/30 border border-dashed border-border">
            <Activity className="h-10 w-10 text-muted-foreground mb-4 opacity-50" />
            <p className="text-sm text-muted-foreground font-medium">Analytics chart visualization area</p>
          </div>
        </div>
      </div>
    </div>
  )
}
