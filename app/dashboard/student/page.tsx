"use client"

import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockEnrollments, mockAssignments, mockSubmissions, mockNotes, mockTests } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { QuickActions } from "@/components/quick-actions"
import Link from "next/link"
import { BookOpen, ClipboardList, FileText, PenTool, ArrowRight, Calendar, Library, Plus } from "lucide-react"

export default function StudentDashboard() {
  const { user } = useAuth()
  
  const myEnrollments = mockEnrollments.filter((e) => e.studentId === user?.id)
  const myClassIds = myEnrollments.map((e) => e.classId)
  const myClasses = mockClasses.filter((c) => myClassIds.includes(c.id))
  
  const myAssignments = mockAssignments.filter((a) => myClassIds.includes(a.classId))
  const mySubmissions = mockSubmissions.filter((s) => s.studentId === user?.id)
  const pendingAssignments = myAssignments.filter(
    (a) => !mySubmissions.some((s) => s.assignmentId === a.id)
  )
  
  const myNotes = mockNotes.filter((n) => myClassIds.includes(n.classId))
  const myTests = mockTests.filter((t) => myClassIds.includes(t.classId))

  const stats = [
    {
      label: "Enrolled Classes",
      value: myClasses.length,
      icon: BookOpen,
      color: "bg-primary/10 text-primary",
      href: "/dashboard/student/classes",
    },
    {
      label: "Pending Assignments",
      value: pendingAssignments.length,
      icon: ClipboardList,
      color: "bg-accent/10 text-accent",
      href: "/dashboard/student/assignments",
    },
    {
      label: "Available Notes",
      value: myNotes.length,
      icon: FileText,
      color: "bg-primary/10 text-primary",
      href: "/dashboard/student/notes",
    },
    {
      label: "Upcoming Tests",
      value: myTests.filter((t) => new Date(t.startTime) > new Date()).length,
      icon: PenTool,
      color: "bg-accent/10 text-accent",
      href: "/dashboard/student/tests",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name}! 👋</h1>
        <p className="text-muted-foreground">Here's what's happening with your classes today</p>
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
            label: "Join a Class",
            description: "Enter class code to enroll",
            href: "/dashboard/student/classes",
            icon: Plus,
            variant: "default",
          },
          {
            label: "View Assignments",
            description: "Check pending work",
            href: "/dashboard/student/assignments",
            icon: ClipboardList,
          },
          {
            label: "Browse Library",
            description: "Access study materials",
            href: "/dashboard/student/library",
            icon: Library,
          },
          {
            label: "My Notes",
            description: "Review class notes",
            href: "/dashboard/student/notes",
            icon: FileText,
          },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Pending Assignments</CardTitle>
              <CardDescription>Assignments that need your attention</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/student/assignments">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {pendingAssignments.length === 0 ? (
              <p className="text-muted-foreground text-sm">No pending assignments. Great job!</p>
            ) : (
              <div className="flex flex-col gap-3">
                {pendingAssignments.slice(0, 3).map((assignment) => {
                  const cls = myClasses.find((c) => c.id === assignment.classId)
                  const isOverdue = new Date(assignment.dueDate) < new Date()
                  return (
                    <div
                      key={assignment.id}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-foreground">{assignment.title}</p>
                        <p className="text-sm text-muted-foreground">{cls?.name}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {new Date(assignment.dueDate).toLocaleDateString()}
                        </div>
                        {isOverdue && (
                          <Badge variant="destructive" className="text-xs">
                            Overdue
                          </Badge>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Classes</CardTitle>
              <CardDescription>Classes you are enrolled in</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/student/classes">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {myClasses.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                You are not enrolled in any classes yet.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {myClasses.slice(0, 3).map((cls) => {
                  const notesCount = mockNotes.filter((n) => n.classId === cls.id).length
                  return (
                    <div
                      key={cls.id}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-foreground">{cls.name}</p>
                        <p className="text-sm text-muted-foreground">Code: {cls.code}</p>
                      </div>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {notesCount} notes
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
