"use client"

import React from "react"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  ClipboardList,
  Settings,
  LogOut,
  Library,
  FolderOpen,
  PenTool,
  Upload,
} from "lucide-react"
import type { UserRole } from "@/lib/types"

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
}

const navItemsByRole: Record<UserRole, NavItem[]> = {
  hod: [
    { label: "Dashboard", href: "/dashboard/hod", icon: LayoutDashboard },
    { label: "Lecturers", href: "/dashboard/hod/lecturers", icon: Users },
    { label: "Subjects", href: "/dashboard/hod/subjects", icon: BookOpen },
    { label: "Modules", href: "/dashboard/hod/modules", icon: FolderOpen },
  ],
  lecturer: [
    { label: "Dashboard", href: "/dashboard/lecturer", icon: LayoutDashboard },
    { label: "My Classes", href: "/dashboard/lecturer/classes", icon: BookOpen },
    { label: "Assignments", href: "/dashboard/lecturer/assignments", icon: ClipboardList },
    { label: "Tests", href: "/dashboard/lecturer/tests", icon: PenTool },
    { label: "Submissions", href: "/dashboard/lecturer/submissions", icon: Upload },
  ],
  student: [
    { label: "Dashboard", href: "/dashboard/student", icon: LayoutDashboard },
    { label: "My Classes", href: "/dashboard/student/classes", icon: BookOpen },
    { label: "Assignments", href: "/dashboard/student/assignments", icon: ClipboardList },
    { label: "Tests", href: "/dashboard/student/tests", icon: PenTool },
    { label: "Notes", href: "/dashboard/student/notes", icon: FileText },
  ],
  librarian: [
    { label: "Dashboard", href: "/dashboard/librarian", icon: LayoutDashboard },
    { label: "Resources", href: "/dashboard/librarian/resources", icon: Library },
    { label: "Categories", href: "/dashboard/librarian/categories", icon: FolderOpen },
  ],
}

export function DashboardSidebar() {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  if (!user) return null

  const navItems = navItemsByRole[user.role] || []

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <aside className="w-64 bg-sidebar-background text-sidebar-foreground flex flex-col h-screen fixed left-0 top-0">
      <div className="p-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg">EduPortal</h1>
            <p className="text-xs text-sidebar-foreground/70 capitalize">{user.role} Portal</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const isModules = item.label === "Modules"
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors relative",
                    isActive
                      ? "bg-yellow-500 text-black font-semibold shadow-lg"
                      : "text-sidebar-foreground/90 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                  {isModules && (
                    <span className="ml-auto flex items-center gap-1">
                      <span className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-pulse shadow-lg" />
                      <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-lg" style={{ animationDelay: '0.5s' }} />
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-sidebar-accent rounded-full flex items-center justify-center">
            <span className="text-sm font-medium">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/70 truncate">{user.ecNumber}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
            asChild
          >
            <Link href="/settings">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </aside>
  )
}
