"use client"

import React from "react"

import Link from "next/link"
import Image from "next/image"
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
    { label: "Library", href: "/dashboard/hod/library", icon: Library },
  ],
  lecturer: [
    { label: "Dashboard", href: "/dashboard/lecturer", icon: LayoutDashboard },
    { label: "My Classes", href: "/dashboard/lecturer/classes", icon: BookOpen },
    { label: "Assignments", href: "/dashboard/lecturer/assignments", icon: ClipboardList },
    { label: "Tests", href: "/dashboard/lecturer/tests", icon: PenTool },
    { label: "Submissions", href: "/dashboard/lecturer/submissions", icon: Upload },
    { label: "Library", href: "/dashboard/lecturer/library", icon: Library },
  ],
  student: [
    { label: "Dashboard", href: "/dashboard/student", icon: LayoutDashboard },
    { label: "My Classes", href: "/dashboard/student/classes", icon: BookOpen },
    { label: "Assignments", href: "/dashboard/student/assignments", icon: ClipboardList },
    { label: "Tests", href: "/dashboard/student/tests", icon: PenTool },
    { label: "Notes", href: "/dashboard/student/notes", icon: FileText },
    { label: "Library", href: "/dashboard/student/library", icon: Library },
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
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen fixed left-0 top-0 shadow-sm">
      <div className="p-4 border-b border-gray-200">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-12 h-12 relative flex-shrink-0">
            <Image
              src="/mtc-logo.png"
              alt="Masvingo Teachers College"
              width={48}
              height={48}
              className="object-contain"
            />
          </div>
          <div>
            <h1 className="font-bold text-sm leading-tight text-gray-900">Masvingo Teachers College</h1>
            <p className="text-xs text-gray-500 capitalize">{user.role} Portal</p>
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
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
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

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-blue-700">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.ecNumber}</p>
            {user.faculty && (
              <p className="text-xs text-blue-600 truncate">{user.faculty}{user.department ? ` · ${user.department}` : ''}</p>
            )}
            {(user as any).subject && (
              <p className="text-xs text-green-600 truncate">{(user as any).subject}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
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
            className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </aside>
  )
}
