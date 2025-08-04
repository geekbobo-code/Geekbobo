"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Loader2, LogOut, User, Crown } from "lucide-react"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold">GeekBobo SaaS Platform</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span className="text-sm font-medium">{session.user.name || session.user.email}</span>
                {session.user.subscriptionStatus !== "free" && (
                  <Crown className="h-4 w-4 text-yellow-500" />
                )}
              </div>
              
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold">Welcome to your Dashboard!</h2>
            <p className="text-muted-foreground mt-2">
              Your SaaS platform is ready. Here's what we've built for you:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">🔐 Authentication</h3>
              <p className="text-sm text-muted-foreground">
                Secure login/register system with NextAuth.js
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">🗄️ Database</h3>
              <p className="text-sm text-muted-foreground">
                PostgreSQL with Prisma ORM for data management
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">🎨 Professional UI</h3>
              <p className="text-sm text-muted-foreground">
                Tailwind CSS with dark/light mode support
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">🔗 Service Integration</h3>
              <p className="text-sm text-muted-foreground">
                Ready for Odoo, Chatwoot, WordPress & n8n
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">🚀 Multi-Tenant</h3>
              <p className="text-sm text-muted-foreground">
                Built for multiple customers and subscriptions
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-2">🛡️ Secure API</h3>
              <p className="text-sm text-muted-foreground">
                Protected routes and session management
              </p>
            </div>
          </div>

          <div className="bg-muted/50 border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Your Account Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium">{session.user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium">{session.user.name || "Not set"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subscription:</span>
                <span className={`font-medium capitalize ${
                  session.user.subscriptionStatus === "free" 
                    ? "text-muted-foreground" 
                    : "text-primary"
                }`}>
                  {session.user.subscriptionStatus}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">User ID:</span>
                <span className="font-mono text-xs">{session.user.id}</span>
              </div>
            </div>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <p>🎉 Phase 1, Step 2 Complete! Your authentication system is ready.</p>
            <p className="mt-1">Next: API Proxy Layer for service integration</p>
          </div>
        </div>
      </main>
    </div>
  )
}