"use client"

import React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardSidebar } from "@/components/dashboard-sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted">
        <p className="text-muted-foreground">Redirecting to login...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative">
      {/* Background image - more visible for testing */}
      <div 
        className="fixed inset-0 bg-cover bg-center -z-10"
        style={{
          backgroundImage: 'url(/college-bg.jpg)',
          filter: 'blur(4px)',
          opacity: 0.3
        }}
      />
      {/* Light overlay to ensure readability */}
      <div className="fixed inset-0 bg-white/60 -z-10" />
      
      <DashboardSidebar />
      <main className="ml-64 p-8">{children}</main>
    </div>
  )
}
