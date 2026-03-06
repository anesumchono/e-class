"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Users, FileText, Copy, Check, BookOpen } from "lucide-react"

interface Module {
  id: string
  name: string
  code: string
  faculty: string
  description?: string
}

interface Class {
  id: string
  name: string
  description?: string
  schedule?: string
  room?: string
  class_code: string
  module_id: string
  module_name: string
  module_code: string
  student_count?: number
}

interface Student {
  id: string
  name: string
  email: string
  student_id: string
  enrolled_at: string
}

export default function LecturerClassesPage() {
  const { user } = useAuth()
  const [modules, setModules] = useState<Module[]>([])
  const [classes, setClasses] = useState<Class[]>([])
  const [selectedClass, setSelectedClass] = useState<Class | null>(null)
  const [students, setStudents] = useState<Student[]>([])
  const [loadingStudents, setLoadingStudents] = useState(false)
  const [loading, setLoading] = useState(true)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  
  // Create class form state
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newClassName, setNewClassName] = useState("")
  const [newClassModule, setNewClassModule] = useState("")
  const [newClassDescription, setNewClassDescription] = useState("")
  const [newClassSchedule, setNewClassSchedule] = useState("")
  const [newClassRoom, setNewClassRoom] = useState("")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchData()
  }, [user])

  const fetchData = async () => {
    if (!user?.id) return
    
    try {
      setLoading(true)
      
      // Fetch lecturer's assigned modules
      const modulesRes = await fetch('http://localhost/e-classroom/api/index.php?action=modules')
      const modulesData = await modulesRes.json()
      
      // Filter modules assigned to this lecturer
      const assignedModules = (modulesData.data || []).filter((m: any) => 
        m.lecturer_id === user.id
      )
      
      // Fetch lecturer's classes
      const classesRes = await fetch(`http://localhost/e-classroom/api/index.php?action=classes&lecturer_id=${user.id}`)
      const classesData = await classesRes.json()
      
      setModules(assignedModules)
      setClasses(classesData.data || [])
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateClass = async () => {
    if (!newClassName || !newClassModule || !user?.id) {
      alert('Please fill in class name and select a module')
      return
    }

    try {
      setSubmitting(true)
      
      const response = await fetch('http://localhost/e-classroom/api/index.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'classes',
          module_id: newClassModule,
          lecturer_id: user.id,
          name: newClassName,
          description: newClassDescription || null,
          schedule: newClassSchedule || null,
          room: newClassRoom || null,
          max_students: 50
        })
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create class')
      }

      alert(`Class created successfully! Class code: ${data.class_code}`)
      
      // Reset form
      setNewClassName("")
      setNewClassModule("")
      setNewClassDescription("")
      setNewClassSchedule("")
      setNewClassRoom("")
      setIsDialogOpen(false)
      
      // Refresh classes
      await fetchData()
    } catch (err: any) {
      console.error('Create class error:', err)
      alert(err.message || 'Failed to create class. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const copyClassCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const fetchClassStudents = async (classId: string) => {
    try {
      setLoadingStudents(true)
      const response = await fetch(`http://localhost/e-classroom/api/index.php?action=class-students&class_id=${classId}`)
      const data = await response.json()
      setStudents(data.data || [])
    } catch (err) {
      console.error('Error fetching students:', err)
      setStudents([])
    } finally {
      setLoadingStudents(false)
    }
  }

  const handleSelectClass = (cls: Class) => {
    setSelectedClass(cls)
    fetchClassStudents(cls.id)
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
          <p className="text-muted-foreground">Create and manage your classes</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button disabled={modules.length === 0}>
              <Plus className="w-4 h-4 mr-2" />
              Create Class
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Class</DialogTitle>
              <DialogDescription>
                Create a class for one of your assigned modules. Students will use the generated code to join.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="className">Class Name <span className="text-destructive">*</span></Label>
                <Input
                  id="className"
                  placeholder="e.g., Programming Fundamentals - Morning"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <Label htmlFor="module">Module <span className="text-destructive">*</span></Label>
                <Select value={newClassModule} onValueChange={setNewClassModule}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a module" />
                  </SelectTrigger>
                  <SelectContent>
                    {modules.map((module) => (
                      <SelectItem key={module.id} value={module.id}>
                        {module.name} ({module.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex flex-col gap-2">
                <Label htmlFor="schedule">Schedule (Optional)</Label>
                <Input
                  id="schedule"
                  placeholder="e.g., Mon/Wed/Fri 9:00-11:00"
                  value={newClassSchedule}
                  onChange={(e) => setNewClassSchedule(e.target.value)}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <Label htmlFor="room">Room (Optional)</Label>
                <Input
                  id="room"
                  placeholder="e.g., Lab 101"
                  value={newClassRoom}
                  onChange={(e) => setNewClassRoom(e.target.value)}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the class"
                  value={newClassDescription}
                  onChange={(e) => setNewClassDescription(e.target.value)}
                  rows={3}
                />
              </div>
              
              <Button 
                onClick={handleCreateClass} 
                disabled={!newClassName || !newClassModule || submitting}
              >
                {submitting ? 'Creating...' : 'Create Class'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {modules.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Modules Assigned</h3>
            <p className="text-muted-foreground">
              You need to be assigned to modules by your HOD before you can create classes.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-foreground">All Classes ({classes.length})</h2>
          {classes.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No classes created yet.</p>
                {modules.length > 0 && (
                  <Button 
                    variant="outline" 
                    className="mt-3"
                    onClick={() => setIsDialogOpen(true)}
                  >
                    Create Your First Class
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            classes.map((cls) => {
              return (
                <Card
                  key={cls.id}
                  className={`cursor-pointer transition-colors hover:shadow-md ${
                    selectedClass?.id === cls.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => handleSelectClass(cls)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{cls.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {cls.module_name} ({cls.module_code})
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <code className="text-lg font-bold font-mono bg-primary/10 text-primary px-3 py-1 rounded border-2 border-primary/20">
                          {cls.class_code}
                        </code>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="w-4 h-4" />
                          {cls.student_count || 0}
                        </div>
                      </div>
                    </div>
                    
                    {cls.schedule && (
                      <p className="text-xs text-muted-foreground mb-2">
                        📅 {cls.schedule}
                      </p>
                    )}
                    
                    {cls.room && (
                      <p className="text-xs text-muted-foreground mb-2">
                        📍 {cls.room}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-end mt-3 pt-3 border-t border-border">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          copyClassCode(cls.class_code)
                        }}
                      >
                        {copiedCode === cls.class_code ? (
                          <>
                            <Check className="w-4 h-4 mr-2 text-accent" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Code
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>

        <div className="lg:col-span-2">
          {selectedClass ? (
            <Card>
              <CardHeader>
                <CardTitle>{selectedClass.name}</CardTitle>
                <CardDescription>
                  {selectedClass.module_name} ({selectedClass.module_code})
                  {selectedClass.description && ` • ${selectedClass.description}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview">
                  <TabsList className="mb-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="students">Students</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="overview">
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-foreground">
                                {selectedClass.student_count || 0}
                              </p>
                              <p className="text-sm text-muted-foreground">Students Enrolled</p>
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-primary">
                                {selectedClass.class_code}
                              </p>
                              <p className="text-sm text-muted-foreground">Class Code</p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      <div className="p-4 bg-muted rounded-lg">
                        <h4 className="font-medium text-foreground mb-2">Class Information</h4>
                        <div className="space-y-2 text-sm">
                          {selectedClass.schedule && (
                            <p><span className="font-medium">Schedule:</span> {selectedClass.schedule}</p>
                          )}
                          {selectedClass.room && (
                            <p><span className="font-medium">Room:</span> {selectedClass.room}</p>
                          )}
                          {selectedClass.description && (
                            <p><span className="font-medium">Description:</span> {selectedClass.description}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                        <h4 className="font-medium text-foreground mb-2">Share Class Code</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Students can join this class using the code: <code className="bg-background px-2 py-1 rounded">{selectedClass.class_code}</code>
                        </p>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => copyClassCode(selectedClass.class_code)}
                        >
                          {copiedCode === selectedClass.class_code ? (
                            <>
                              <Check className="w-4 h-4 mr-2" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 mr-2" />
                              Copy Code
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="students">
                    <div className="flex flex-col gap-3">
                      <p className="text-sm text-muted-foreground">
                        Students enrolled: {selectedClass.student_count || 0}
                      </p>
                      
                      {loadingStudents ? (
                        <div className="text-center py-8">
                          <p className="text-muted-foreground">Loading students...</p>
                        </div>
                      ) : (selectedClass.student_count || 0) === 0 ? (
                        <div className="text-center py-8">
                          <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">No students enrolled yet.</p>
                          <p className="text-sm text-muted-foreground mt-2">
                            Share the class code <code className="bg-muted px-2 py-1 rounded">{selectedClass.class_code}</code> with students to get started.
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-2">
                          {students.map((student, index) => (
                            <Card key={student.id}>
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                      <span className="text-sm font-medium text-primary">
                                        {index + 1}
                                      </span>
                                    </div>
                                    <div>
                                      <p className="font-medium text-foreground">{student.name}</p>
                                      <p className="text-sm text-muted-foreground">{student.student_id}</p>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-xs text-muted-foreground">
                                      Enrolled: {new Date(student.enrolled_at).toLocaleDateString()}
                                    </p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Select a class to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}