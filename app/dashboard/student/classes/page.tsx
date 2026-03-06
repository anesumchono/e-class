"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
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

interface Class {
  id: string
  name: string
  description?: string
  schedule?: string
  room?: string
  class_code: string
  module_name: string
  module_code: string
  lecturer_name: string
  student_count?: number
}

export default function StudentClassesPage() {
  const { user } = useAuth()
  const [classes, setClasses] = useState<Class[]>([])
  const [loading, setLoading] = useState(true)
  const [joinCode, setJoinCode] = useState("")
  const [joinError, setJoinError] = useState("")
  const [joinSuccess, setJoinSuccess] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [joining, setJoining] = useState(false)

  useEffect(() => {
    fetchEnrolledClasses()
  }, [user])

  const fetchEnrolledClasses = async () => {
    if (!user?.id) return
    
    try {
      setLoading(true)
      // Get only classes the student is enrolled in
      const response = await fetch(`http://localhost/e-classroom/api/index.php?action=classes&student_id=${user.id}`)
      const data = await response.json()
      
      if (data.data) {
        setClasses(data.data)
      }
    } catch (err) {
      console.error('Error fetching classes:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleJoinClass = async () => {
    if (!user?.id || !joinCode.trim()) return
    
    try {
      setJoining(true)
      setJoinError("")
      setJoinSuccess(false)
      
      const response = await fetch('http://localhost/e-classroom/api/index.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'enroll-class',
          class_code: joinCode.trim(),
          student_id: user.id
        })
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to join class')
      }

      setJoinSuccess(true)
      setJoinCode("")
      
      // Refresh classes after successful enrollment
      setTimeout(async () => {
        await fetchEnrolledClasses()
        setDialogOpen(false)
        setJoinSuccess(false)
      }, 1500)
      
    } catch (err: any) {
      setJoinError(err.message || 'Failed to join class')
    } finally {
      setJoining(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading classes...</p>
      </div>
    )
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
                Enter the 6-character class code provided by your lecturer to join.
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
                  <Button 
                    onClick={handleJoinClass} 
                    disabled={joinCode.length < 6 || joining}
                  >
                    {joining ? 'Joining...' : 'Join Class'}
                  </Button>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {classes.length === 0 ? (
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
          {classes.map((cls) => {
            return (
              <Card key={cls.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{cls.name}</CardTitle>
                      <CardDescription>{cls.module_name} ({cls.module_code})</CardDescription>
                    </div>
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4">
                    {cls.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {cls.description}
                      </p>
                    )}
                    
                    <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{cls.lecturer_name}</p>
                        <p className="text-xs text-muted-foreground">Lecturer</p>
                      </div>
                    </div>

                    {cls.schedule && (
                      <div className="text-sm text-muted-foreground">
                        <p><span className="font-medium">Schedule:</span> {cls.schedule}</p>
                        {cls.room && <p><span className="font-medium">Room:</span> {cls.room}</p>}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Users className="w-4 h-4" />
                        {cls.student_count || 0} students
                      </div>
                      <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                        {cls.class_code}
                      </code>
                    </div>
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