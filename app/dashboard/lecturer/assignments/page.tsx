"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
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
import { Plus, Download, Users, Clock, FileText, AlertCircle, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface Assignment {
  id: string
  title: string
  description: string
  due_date: string
  max_score: number
  file_path?: string
  class_name: string
  module_name: string
}

interface Class {
  id: string
  name: string
  module_name: string
  class_code: string
  student_count?: number
}

export default function LecturerAssignmentsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [classes, setClasses] = useState<Class[]>([])
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  
  // Form state
  const [selectedClass, setSelectedClass] = useState("")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [dueTime, setDueTime] = useState("")
  const [maxScore, setMaxScore] = useState("100")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [deletingAssignment, setDeletingAssignment] = useState<string | null>(null)

  useEffect(() => {
    fetchData()
  }, [user])

  const fetchData = async () => {
    if (!user?.id) return
    
    try {
      setLoading(true)
      
      // Fetch lecturer's classes
      const classesRes = await fetch(`http://localhost/e-classroom/api/index.php?action=classes&lecturer_id=${user.id}`)
      const classesData = await classesRes.json()
      
      // Fetch lecturer's assignments
      const assignmentsRes = await fetch(`http://localhost/e-classroom/api/index.php?action=assignments&lecturer_id=${user.id}`)
      const assignmentsData = await assignmentsRes.json()
      
      setClasses(classesData.data || [])
      setAssignments(assignmentsData.data || [])
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateAssignment = async () => {
    if (!selectedClass || !title || !dueDate || !dueTime) {
      alert('Please fill in all required fields')
      return
    }

    try {
      setSubmitting(true)
      
      const formData = new FormData()
      formData.append('action', 'assignments')
      formData.append('class_id', selectedClass)
      formData.append('lecturer_id', user?.id || '')
      formData.append('title', title)
      formData.append('description', description)
      formData.append('due_date', `${dueDate} ${dueTime}:00`)
      formData.append('max_score', maxScore)
      
      if (selectedFile) {
        formData.append('assignment_file', selectedFile)
      }

      const response = await fetch('http://localhost/e-classroom/api/index.php', {
        method: 'POST',
        body: formData
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create assignment')
      }

      // Reset form
      setSelectedClass("")
      setTitle("")
      setDescription("")
      setDueDate("")
      setDueTime("")
      setMaxScore("100")
      setSelectedFile(null)
      setIsDialogOpen(false)
      
      // Refresh assignments
      await fetchData()
    } catch (err: any) {
      alert(err.message || 'Failed to create assignment')
    } finally {
      setSubmitting(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      // Validate PDF only
      if (file.type !== 'application/pdf') {
        alert('Only PDF files are allowed for assignments')
        e.target.value = ''
        return
      }
      setSelectedFile(file)
    }
  }

  const handleDeleteAssignment = async (assignmentId: string) => {
    if (!confirm('Are you sure you want to delete this assignment? This will also delete all submissions.')) {
      return
    }

    try {
      setDeletingAssignment(assignmentId)
      
      const response = await fetch(`http://localhost/e-classroom/api/index.php?action=assignments&id=${assignmentId}`, {
        method: 'DELETE'
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete assignment')
      }

      // Refresh assignments
      await fetchData()
      
    } catch (err: any) {
      alert(err.message || 'Failed to delete assignment')
    } finally {
      setDeletingAssignment(null)
    }
  }

  const downloadFile = (filePath: string) => {
    window.open(`http://localhost/e-classroom/api/index.php?action=download-file&file=${filePath}`, '_blank')
  }

  const formatDateTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleString()
  }

  const getTimeRemaining = (dueDate: string) => {
    const now = new Date()
    const due = new Date(dueDate)
    const diff = due.getTime() - now.getTime()
    
    if (diff <= 0) return { text: 'Overdue', color: 'text-red-600' }
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)
    
    if (hours <= 5) return { text: `${hours}h remaining`, color: 'text-red-600' }
    if (days < 1) return { text: `${hours}h remaining`, color: 'text-orange-600' }
    return { text: `${days}d remaining`, color: 'text-green-600' }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading assignments...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
          <p className="text-muted-foreground">Create and manage assignments for your classes</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Assignment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Assignment</DialogTitle>
              <DialogDescription>
                Create an assignment for your students with optional file attachment.
              </DialogDescription>
            </DialogHeader>
            
            {/* PDF Warning Alert */}
            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-amber-900 mb-1">PDF Files Only</p>
                <p className="text-sm text-amber-800">
                  Assignment files must be in PDF format. Students will view them in read-only mode and cannot download them. 
                  This protects your materials from unauthorized distribution.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col gap-2">
                <Label>Class <span className="text-destructive">*</span></Label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls.id} value={cls.id}>
                        {cls.name} - {cls.module_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex flex-col gap-2">
                <Label>Assignment Title <span className="text-destructive">*</span></Label>
                <Input
                  placeholder="e.g., Essay on Climate Change"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Assignment instructions and requirements"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Due Date <span className="text-destructive">*</span></Label>
                  <Input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Due Time <span className="text-destructive">*</span></Label>
                  <Input
                    type="time"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <Label>Max Score</Label>
                <Input
                  type="number"
                  placeholder="100"
                  value={maxScore}
                  onChange={(e) => setMaxScore(e.target.value)}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <Label>Assignment File (PDF Only)</Label>
                <Input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf"
                />
                {selectedFile && (
                  <p className="text-sm text-muted-foreground">
                    Selected: {selectedFile.name}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Only PDF files are accepted. Students will view in read-only mode.
                </p>
              </div>
              
              <Button onClick={handleCreateAssignment} disabled={submitting}>
                {submitting ? 'Creating...' : 'Create Assignment'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-medium text-blue-900 mb-1">Assignment File Requirements</p>
          <p className="text-sm text-blue-800">
            When attaching files to assignments, only PDF format is accepted. Students will be able to view these files in read-only mode but cannot download them, protecting your materials from unauthorized distribution.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{classes.length}</p>
              <p className="text-sm text-muted-foreground">My Classes</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{assignments.length}</p>
              <p className="text-sm text-muted-foreground">Total Assignments</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">
                {assignments.filter(a => new Date(a.due_date) > new Date()).length}
              </p>
              <p className="text-sm text-muted-foreground">Active Assignments</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {assignments.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No assignments created yet.</p>
            <Button variant="outline" className="mt-4" onClick={() => setIsDialogOpen(true)}>
              Create Your First Assignment
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {assignments.map((assignment) => {
            const timeRemaining = getTimeRemaining(assignment.due_date)
            
            return (
              <Card key={assignment.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{assignment.title}</CardTitle>
                      <CardDescription>
                        {assignment.class_name} - {assignment.module_name}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">
                      {assignment.max_score} pts
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4">
                    {assignment.description && (
                      <p className="text-sm text-muted-foreground">
                        {assignment.description}
                      </p>
                    )}
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Due: {formatDateTime(assignment.due_date)}</span>
                      </div>
                      <span className={timeRemaining.color}>
                        {timeRemaining.text}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {assignment.file_path && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => downloadFile(assignment.file_path!)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download File
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/dashboard/lecturer/submissions?assignment_id=${assignment.id}`)}
                      >
                        <Users className="w-4 h-4 mr-2" />
                        View Submissions
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteAssignment(assignment.id)}
                        disabled={deletingAssignment === assignment.id}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        {deletingAssignment === assignment.id ? 'Deleting...' : 'Delete'}
                      </Button>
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