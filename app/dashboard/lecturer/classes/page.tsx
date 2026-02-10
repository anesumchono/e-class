"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockEnrollments, mockModules, mockUsers, mockNotes } from "@/lib/mock-data"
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
import { Plus, Users, FileText, Copy, Check } from "lucide-react"
import type { Class, Note } from "@/lib/types"

export default function LecturerClassesPage() {
  const { user } = useAuth()
  const [classes, setClasses] = useState<Class[]>(mockClasses)
  const [notes, setNotes] = useState<Note[]>(mockNotes)
  const [selectedClass, setSelectedClass] = useState<Class | null>(null)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [newClassName, setNewClassName] = useState("")
  const [newClassModule, setNewClassModule] = useState("")
  const [newClassDescription, setNewClassDescription] = useState("")
  const [newNoteTitle, setNewNoteTitle] = useState("")
  const [newNoteContent, setNewNoteContent] = useState("")

  const myClasses = classes.filter((c) => c.lecturerId === user?.id)
  const myModules = mockModules.filter((m) => m.lecturerId === user?.id)

  const generateClassCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let code = ""
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return code
  }

  const handleCreateClass = () => {
    if (!newClassName || !newClassModule || !user) return
    
    const newClass: Class = {
      id: String(classes.length + 1),
      name: newClassName,
      code: generateClassCode(),
      moduleId: newClassModule,
      lecturerId: user.id,
      description: newClassDescription,
      createdAt: new Date().toISOString().split("T")[0],
    }
    
    setClasses([...classes, newClass])
    setNewClassName("")
    setNewClassModule("")
    setNewClassDescription("")
  }

  const handleCreateNote = () => {
    if (!selectedClass || !newNoteTitle || !newNoteContent) return
    
    const newNote: Note = {
      id: String(notes.length + 1),
      classId: selectedClass.id,
      title: newNoteTitle,
      content: newNoteContent,
      createdAt: new Date().toISOString().split("T")[0],
    }
    
    setNotes([...notes, newNote])
    setNewNoteTitle("")
    setNewNoteContent("")
  }

  const copyClassCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const getClassStudents = (classId: string) => {
    const enrollments = mockEnrollments.filter((e) => e.classId === classId)
    return enrollments.map((e) => mockUsers.find((u) => u.id === e.studentId)).filter(Boolean)
  }

  const getClassNotes = (classId: string) => {
    return notes.filter((n) => n.classId === classId)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Classes</h1>
          <p className="text-muted-foreground">Create and manage your classes</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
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
                <Label htmlFor="className">Class Name</Label>
                <Input
                  id="className"
                  placeholder="e.g., Python Programming 2024"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="module">Module</Label>
                <Select value={newClassModule} onValueChange={setNewClassModule}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a module" />
                  </SelectTrigger>
                  <SelectContent>
                    {myModules.map((module) => (
                      <SelectItem key={module.id} value={module.id}>
                        {module.name} ({module.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the class"
                  value={newClassDescription}
                  onChange={(e) => setNewClassDescription(e.target.value)}
                />
              </div>
              <Button onClick={handleCreateClass} disabled={!newClassName || !newClassModule}>
                Create Class
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-foreground">All Classes</h2>
          {myClasses.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No classes created yet.</p>
              </CardContent>
            </Card>
          ) : (
            myClasses.map((cls) => {
              const module = myModules.find((m) => m.id === cls.moduleId)
              const studentCount = getClassStudents(cls.id).length
              return (
                <Card
                  key={cls.id}
                  className={`cursor-pointer transition-colors ${
                    selectedClass?.id === cls.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedClass(cls)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-foreground">{cls.name}</p>
                        <p className="text-sm text-muted-foreground">{module?.name}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        {studentCount}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                      <span className="text-xs text-muted-foreground">Code:</span>
                      <div className="flex items-center gap-2">
                        <code className="text-sm font-mono bg-muted px-2 py-1 rounded">
                          {cls.code}
                        </code>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={(e) => {
                            e.stopPropagation()
                            copyClassCode(cls.code)
                          }}
                        >
                          {copiedCode === cls.code ? (
                            <Check className="w-3 h-3 text-accent" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </Button>
                      </div>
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
                <CardDescription>{selectedClass.description || "No description"}</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="students">
                  <TabsList className="mb-4">
                    <TabsTrigger value="students">Students</TabsTrigger>
                    <TabsTrigger value="notes">Notes</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="students">
                    <div className="flex flex-col gap-3">
                      {getClassStudents(selectedClass.id).length === 0 ? (
                        <p className="text-muted-foreground text-sm">No students enrolled yet.</p>
                      ) : (
                        getClassStudents(selectedClass.id).map((student) => (
                          <div
                            key={student?.id}
                            className="flex items-center gap-3 p-3 bg-muted rounded-lg"
                          >
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="text-sm font-medium text-primary">
                                {student?.name.split(" ").map((n) => n[0]).join("")}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{student?.name}</p>
                              <p className="text-sm text-muted-foreground">{student?.ecNumber}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="notes">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-3 p-4 border border-border rounded-lg">
                        <h4 className="font-medium text-foreground">Add New Note</h4>
                        <Input
                          placeholder="Note title"
                          value={newNoteTitle}
                          onChange={(e) => setNewNoteTitle(e.target.value)}
                        />
                        <Textarea
                          placeholder="Note content..."
                          value={newNoteContent}
                          onChange={(e) => setNewNoteContent(e.target.value)}
                          rows={4}
                        />
                        <Button
                          onClick={handleCreateNote}
                          disabled={!newNoteTitle || !newNoteContent}
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          Add Note
                        </Button>
                      </div>
                      
                      <div className="flex flex-col gap-3">
                        {getClassNotes(selectedClass.id).length === 0 ? (
                          <p className="text-muted-foreground text-sm">No notes added yet.</p>
                        ) : (
                          getClassNotes(selectedClass.id).map((note) => (
                            <div key={note.id} className="p-4 bg-muted rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-foreground">{note.title}</h4>
                                <span className="text-xs text-muted-foreground">
                                  {new Date(note.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground">{note.content}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">Select a class to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
