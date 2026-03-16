"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QuickActions } from "@/components/quick-actions"
import { Users, BookOpen, FolderOpen, UserCheck, Plus, Library } from "lucide-react"

const API = "http://localhost/e-classroom/api/index.php"

export default function HODDashboard() {
  const { user } = useAuth()
  const [lecturers, setLecturers] = useState<any[]>([])
  const [students, setStudents] = useState<any[]>([])
  const [modules, setModules] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, modulesRes] = await Promise.all([
          fetch(`${API}?action=users`),
          fetch(`${API}?action=modules`),
        ])
        const usersData = await usersRes.json()
        const modulesData = await modulesRes.json()

        const allUsers: any[] = usersData.data || []
        const allModules: any[] = modulesData.data || []

        // Filter lecturers by same faculty (and subject for Secondary)
        const filteredLecturers = allUsers.filter((u: any) => {
          if (u.role !== 'lecturer') return false
          const facultyMatch = u.faculty?.toLowerCase() === user?.faculty?.toLowerCase()
          if (user?.faculty?.toLowerCase() === 'secondary' && (user as any)?.subject) {
            return facultyMatch && u.subject?.toLowerCase() === (user as any).subject?.toLowerCase()
          }
          return facultyMatch
        })

        setLecturers(filteredLecturers)
        setStudents(allUsers.filter((u: any) => u.role === 'student'))
        setModules(allModules)
      } catch (err) {
        console.error('Failed to load dashboard data', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [user])

  const assignedModules = modules.filter((m: any) => m.lecturer_id)
  const unassignedModules = modules.filter((m: any) => !m.lecturer_id)

  const stats = [
    { label: "Total Lecturers", value: lecturers.length, icon: Users, color: "bg-primary/10 text-primary" },
    { label: "Total Students", value: students.length, icon: UserCheck, color: "bg-accent/10 text-accent" },
    { label: "Total Modules", value: modules.length, icon: BookOpen, color: "bg-primary/10 text-primary" },
    { label: "Assigned Modules", value: `${assignedModules.length}/${modules.length}`, icon: FolderOpen, color: "bg-accent/10 text-accent" },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name}! 👋</h1>
        <p className="text-muted-foreground">
          {user?.faculty && <span>{user.faculty} Faculty</span>}
          {(user as any)?.department && <span> · {(user as any).department} Department</span>}
          {!(user?.faculty) && 'Department Overview and Management'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:shadow-lg hover:scale-105 transition-all border-2 hover:border-primary/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{loading ? '...' : stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <QuickActions
        actions={[
          { label: "Create Module", description: "Add new module", href: "/dashboard/hod/modules", icon: Plus, variant: "default" },
          { label: "Manage Lecturers", description: "View staff members", href: "/dashboard/hod/lecturers", icon: Users },
          { label: "Manage Subjects", description: "View all subjects", href: "/dashboard/hod/subjects", icon: BookOpen },
          { label: "Browse Library", description: "Access resources", href: "/dashboard/hod/library", icon: Library },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Lecturers</CardTitle>
            <CardDescription>Staff members in your faculty</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-sm text-muted-foreground">Loading...</p>
            ) : lecturers.length === 0 ? (
              <p className="text-sm text-muted-foreground">No lecturers registered yet.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {lecturers.map((lecturer) => (
                  <div key={lecturer.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {lecturer.name.split(" ").map((n: string) => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{lecturer.name}</p>
                        <p className="text-sm text-muted-foreground">{lecturer.ecNumber}</p>
                      </div>
                    </div>
                    <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                      {modules.filter((m: any) => m.lecturer_id == lecturer.id).length} modules
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Unassigned Modules</CardTitle>
            <CardDescription>Modules that need a lecturer assigned</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-sm text-muted-foreground">Loading...</p>
            ) : unassignedModules.length === 0 ? (
              <p className="text-sm text-muted-foreground">All modules have been assigned.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {unassignedModules.map((module: any) => (
                  <div key={module.id} className="flex items-center justify-between p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{module.name}</p>
                      <p className="text-sm text-muted-foreground">{module.code}</p>
                    </div>
                    <span className="text-xs bg-destructive/10 text-destructive px-2 py-1 rounded">Unassigned</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
