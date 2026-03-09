"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { QuickActions } from "@/components/quick-actions"
import Link from "next/link"
import { BookOpen, Users, ClipboardList, Upload, ArrowRight, Plus, Library, PenTool } from "lucide-react"

export default function LecturerDashboard() {
  const { user } = useAuth()
  const [classes, setClasses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    if (user?.id) {
      fetchClasses()
    }
  }, [user])
  
  const fetchClasses = async () => {
    try {
      const response = await fetch(`http://localhost/e-classroom/api/index.php?action=classes&lecturer_id=${user?.id}`)
      const data = await response.json()
      setClasses(data.data || [])
    } catch (error) {
      console.error('Error fetching classes:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const totalStudents = classes.reduce((sum, cls) => sum + (parseInt(cls.student_count) || 0), 0)

  const stats = [
    {
      label: "My Classes",
      value: classes.length,
      icon: BookOpen,
      color: "bg-primary/10 text-primary",
      href: "/dashboard/lecturer/classes",
    },
    {
      label: "Total Students",
      value: totalStudents,
      icon: Users,
      color: "bg-accent/10 text-accent",
      href: "/dashboard/lecturer/classes",
    },
    {
      label: "Assignments",
      value: 0,
      icon: ClipboardList,
      color: "bg-primary/10 text-primary",
      href: "/dashboard/lecturer/assignments",
    },
    {
      label: "Pending Reviews",
      value: 0,
      icon: Upload,
      color: "bg-accent/10 text-accent",
      href: "/dashboard/lecturer/submissions",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name}! 👋</h1>
        <p className="text-muted-foreground">Manage your classes and assignments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:shadow-lg hover:scale-105 transition-all cursor-pointer border-2 hover:border-primary/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <QuickActions
        actions={[
          {
            label: "Create Class",
            description: "Start a new class",
            href: "/dashboard/lecturer/classes",
            icon: Plus,
            variant: "default",
          },
          {
            label: "New Assignment",
            description: "Create assignment",
            href: "/dashboard/lecturer/assignments",
            icon: ClipboardList,
          },
          {
            label: "Create Test",
            description: "Add a new test",
            href: "/dashboard/lecturer/tests",
            icon: PenTool,
          },
          {
            label: "Browse Library",
            description: "Access resources",
            href: "/dashboard/lecturer/library",
            icon: Library,
          },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Classes</CardTitle>
              <CardDescription>Classes you are currently teaching</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/lecturer/classes">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-muted-foreground text-sm">Loading...</p>
            ) : classes.length === 0 ? (
              <p className="text-muted-foreground text-sm">No classes created yet.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {classes.slice(0, 3).map((cls) => (
                  <div
                    key={cls.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-foreground">{cls.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {cls.module_name} - Code: {cls.class_code}
                      </p>
                    </div>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {cls.student_count || 0} students
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Assignments</CardTitle>
              <CardDescription>Latest assignments you have created</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/lecturer/assignments">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">No assignments created yet.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
