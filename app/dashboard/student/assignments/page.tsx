"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar, Upload, Check, FileText, Download, Clock, AlertTriangle, Eye } from "lucide-react"

interface Assignment {
  id: string
  title: string
  description: string
  due_date: string
  max_score: number
  file_path?: string
  class_name: string
  module_name: string
  lecturer_name: string
  submission_id?: string
  submitted_at?: string
  score?: number
  is_late?: boolean
}

interface CountdownProps {
  dueDate: string
}

function CountdownTimer({ dueDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number
    hours: number
    minutes: number
    seconds: number
    isOverdue: boolean
    isWarning: boolean
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, isOverdue: false, isWarning: false })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const due = new Date(dueDate).getTime()
      const difference = due - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)
        
        const totalHours = Math.floor(difference / (1000 * 60 * 60))
        const isWarning = totalHours <= 5
        
        setTimeLeft({ days, hours, minutes, seconds, isOverdue: false, isWarning })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOverdue: true, isWarning: false })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [dueDate])

  if (timeLeft.isOverdue) {
    return (
      <div className="flex items-center gap-2 text-red-600">
        <AlertTriangle className="w-4 h-4" />
        <span className="font-medium">Overdue</span>
      </div>
    )
  }

  const textColor = timeLeft.isWarning ? "text-red-600" : "text-orange-600"
  
  return (
    <div className={`flex items-center gap-2 ${textColor}`}>
      <Clock className="w-4 h-4" />
      <span className="font-medium">
        {timeLeft.days > 0 && `${timeLeft.days}d `}
        {timeLeft.hours.toString().padStart(2, '0')}:
        {timeLeft.minutes.toString().padStart(2, '0')}:
        {timeLeft.seconds.toString().padStart(2, '0')}
        {timeLeft.isWarning && " remaining"}
      </span>
    </div>
  )
}

export default function StudentAssignmentsPage() {
  const { user } = useAuth()
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [submittingAssignment, setSubmittingAssignment] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchAssignments()
  }, [user])

  const fetchAssignments = async () => {
    if (!user?.id) return
    
    try {
      setLoading(true)
      const response = await fetch(`http://localhost/e-classroom/api/index.php?action=assignments&student_id=${user.id}`)
      const data = await response.json()
      
      if (data.data) {
        setAssignments(data.data)
      }
    } catch (err) {
      console.error('Error fetching assignments:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (assignmentId: string) => {
    if (!selectedFile || !user?.id) return

    try {
      setSubmitting(true)
      
      const formData = new FormData()
      formData.append('action', 'submit-assignment')
      formData.append('assignment_id', assignmentId)
      formData.append('student_id', user.id)
      formData.append('submission_file', selectedFile)

      const response = await fetch('http://localhost/e-classroom/api/index.php', {
        method: 'POST',
        body: formData
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit assignment')
      }

      // Reset form and refresh assignments
      setSelectedFile(null)
      setSubmittingAssignment(null)
      await fetchAssignments()
      
    } catch (err: any) {
      alert(err.message || 'Failed to submit assignment')
    } finally {
      setSubmitting(false)
    }
  }

  const viewAssignmentPDF = (filePath: string, assignmentTitle: string) => {
    // Open PDF in view-only mode (new tab with embedded viewer)
    const pdfUrl = `http://localhost/e-classroom/${filePath}`
    const viewerUrl = `http://localhost/e-classroom/view-pdf.php?file=${encodeURIComponent(filePath)}&title=${encodeURIComponent(assignmentTitle)}`
    window.open(viewerUrl, '_blank')
  }

  const downloadFile = (filePath: string) => {
    window.open(`http://localhost/e-classroom/api/index.php?action=download-file&file=${filePath}`, '_blank')
  }

  const formatDateTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleString()
  }

  const pendingAssignments = assignments.filter(a => !a.submission_id)
  const submittedAssignments = assignments.filter(a => a.submission_id)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading assignments...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
        <p className="text-muted-foreground">View and submit your assignments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{assignments.length}</p>
              <p className="text-sm text-muted-foreground">Total Assignments</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{pendingAssignments.length}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">{submittedAssignments.length}</p>
              <p className="text-sm text-muted-foreground">Submitted</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending ({pendingAssignments.length})
          </TabsTrigger>
          <TabsTrigger value="submitted">
            Submitted ({submittedAssignments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-4">
          {pendingAssignments.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Check className="w-12 h-12 text-accent mx-auto mb-4" />
                <p className="text-lg font-medium text-foreground">All caught up!</p>
                <p className="text-muted-foreground">You have no pending assignments.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pendingAssignments.map((assignment) => {
                const isOverdue = new Date(assignment.due_date) < new Date()

                return (
                  <Card key={assignment.id} className={isOverdue ? "border-red-200" : ""}>
                    <CardHeader className="pb-3">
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
                            <Calendar className="w-4 h-4" />
                            <span>Due: {formatDateTime(assignment.due_date)}</span>
                          </div>
                        </div>
                        
                        <CountdownTimer dueDate={assignment.due_date} />
                        
                        <div className="flex items-center gap-2">
                          {assignment.file_path && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => viewAssignmentPDF(assignment.file_path!, assignment.title)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View Assignment
                            </Button>
                          )}
                          
                          {!isOverdue && (
                            <Dialog
                              open={submittingAssignment === assignment.id}
                              onOpenChange={(open) =>
                                setSubmittingAssignment(open ? assignment.id : null)
                              }
                            >
                              <DialogTrigger asChild>
                                <Button size="sm">
                                  <Upload className="w-4 h-4 mr-2" />
                                  Submit
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Submit Assignment</DialogTitle>
                                  <DialogDescription>
                                    {assignment.title} - {assignment.class_name}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="flex flex-col gap-4 mt-4">
                                  <div className="flex flex-col gap-2">
                                    <Label>Upload File <span className="text-destructive">*</span></Label>
                                    <Input
                                      type="file"
                                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                                      accept=".pdf,.doc,.docx,.txt,.zip"
                                    />
                                    {selectedFile && (
                                      <p className="text-sm text-muted-foreground">
                                        Selected: {selectedFile.name}
                                      </p>
                                    )}
                                    <p className="text-xs text-muted-foreground">
                                      Supported formats: PDF, DOC, DOCX, TXT, ZIP
                                    </p>
                                  </div>
                                  <Button
                                    onClick={() => handleSubmit(assignment.id)}
                                    disabled={!selectedFile || submitting}
                                  >
                                    {submitting ? 'Submitting...' : 'Submit Assignment'}
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="submitted" className="mt-4">
          {submittedAssignments.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No submitted assignments yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {submittedAssignments.map((assignment) => {
                return (
                  <Card key={assignment.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{assignment.title}</CardTitle>
                          <CardDescription>
                            {assignment.class_name} - {assignment.module_name}
                          </CardDescription>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          {assignment.score !== null && assignment.score !== undefined ? (
                            <Badge variant="default" className="bg-accent text-accent-foreground">
                              {assignment.score}/{assignment.max_score}
                            </Badge>
                          ) : (
                            <Badge variant="secondary">Pending Review</Badge>
                          )}
                          {assignment.is_late && (
                            <Badge variant="destructive" className="text-xs">
                              Late
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                          <Check className="w-4 h-4 text-green-600" />
                          <span className="text-sm text-muted-foreground">
                            Submitted on {formatDateTime(assignment.submitted_at || '')}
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
                              Download Assignment
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}