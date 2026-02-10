"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockEnrollments, mockModules, mockUsers } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Users, BookOpen, User, Check } from "lucide-react"
import type { ClassEnrollment } from "@/lib/types"

export default function StudentClassesPage() {
  const { user } = useAuth()
  const [enrollments, setEnrollments] = useState<ClassEnrollment[]>(mockEnrollments)
  const [joinCode, setJoinCode] = useState("")
  const [joinError, setJoinError] = useState("")
  const [joinSuccess, setJoinSuccess] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const myEnrollments = enrollments.filter((e) => e.studentId === user?.id)
  const myClassIds = myEnrollments.map((e) => e.classId)
  const myClasses = mockClasses.filter((c) => myClassIds.includes(c.id))

  const handleJoinClass = () => {
    setJoinError("")
    setJoinSuccess(false)
    
    const classToJoin = mockClasses.find(
      (c) => c.code.toLowerCase() === joinCode.toLowerCase()
    )
    
    if (!classToJoin) {
      setJoinError("Invalid class code. Please check and try again.")
      return
    }
    
    if (myClassIds.includes(classToJoin.id)) {
      setJoinError("You are already enrolled in this class.")
      return
    }
    
    const newEnrollment: ClassEnrollment = {
      id: String(enrollments.length + 1),
      classId: classToJoin.id,
      studentId: user?.id || "",
      enrolledAt: new Date().toISOString().split("T")[0],
    }
    
    setEnrollments([...enrollments, newEnrollment])
    setJoinSuccess(true)
    setJoinCode("")
    
    setTimeout(() => {
      setDialogOpen(false)
      setJoinSuccess(false)
    }, 1500)
  }

  const getClassStudentCount = (classId: string) => {
    return enrollments.filter((e) => e.classId === classId).length
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Classes</h1>
          <p className="text-muted-foreground">View and join classes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Join Class
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Join a Class</DialogTitle>
              <DialogDescription>
                Enter the class code provided by your lecturer to join.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              {joinSuccess ? (
                <div className="flex flex-col items-center justify-center py-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-accent" />
                  </div>
                  <p className="text-lg font-medium text-foreground">Successfully Joined!</p>
                  <p className="text-sm text-muted-foreground">You are now enrolled in the class.</p>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="code">Class Code</Label>
                    <Input
                      id="code"
                      placeholder="Enter 6-character code"
                      value={joinCode}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      maxLength={6}
                      className="text-center text-lg tracking-widest font-mono"
                    />
                    {joinError && (
                      <p className="text-sm text-destructive">{joinError}</p>
                    )}
                  </div>
                  <Button onClick={handleJoinClass} disabled={joinCode.length < 6}>
                    Join Class
                  </Button>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {myClasses.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Classes Yet</h3>
            <p className="text-muted-foreground mb-4">
              You haven&apos;t joined any classes yet. Get a class code from your lecturer to get started.
            </p>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Join Your First Class
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myClasses.map((cls) => {
            const module = mockModules.find((m) => m.id === cls.moduleId)
            const lecturer = mockUsers.find((u) => u.id === cls.lecturerId)
            const studentCount = getClassStudentCount(cls.id)

            return (
              <Card key={cls.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{cls.name}</CardTitle>
                      <CardDescription>{module?.name}</CardDescription>
                    </div>
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {cls.description || "No description available"}
                  </p>
                  
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg mb-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{lecturer?.name}</p>
                      <p className="text-xs text-muted-foreground">Lecturer</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      {studentCount} students
                    </div>
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                      {cls.code}
                    </code>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
