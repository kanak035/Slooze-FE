import { AuthGuard } from "@/components/auth/AuthGuard"
import { Sidebar } from "@/components/layout/Sidebar"
import { Header } from "@/components/layout/Header"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden sm:ml-64">
          <Header />
          <main className="mx-auto w-full max-w-screen-2xl p-6 md:p-10 animate-fade-in">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  )
}
