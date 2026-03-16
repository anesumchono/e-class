"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ArrowLeft, Download, User, Clock, FileText, Star } from "lucide-react"
import Link from "next/link"

interface Submission {
  id: string
  assignment_id: string
  student_id: string
  student_name: string
  student_number: string
  file_path: string
  submitted_at: string
  score?: number
  grade?: number
  feedback?: string
  is_late: boolean
}

interface Assignment {
  id: string
  title: string
  class_name: string
  module_name: string
  max_score: number
  due_date: string
}

export default function LecturerSubmissionsPage() {
  const searchParams = useSearchParams()
  const assignmentId = searchParams.get('assignment_id')
  
  const [assignment, setAssignment] = useState<Assignment | null>(null)
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [gradingSubmission, setGradingSubmission] = useState<string | null>(null)
  const [score, setScore] = useState("")
  const [feedback, setFeedback] = useState("")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (assignmentId) {
      fetchData()
    }
  }, [assignmentId])

  const fetchData = async () => {
    if (!assignmentId) return
    
    try {
      setLoading(true)
      
      // Fetch assignment details
      const assignmentRes = await fetch(`http://localhost/e-classroom/api/index.php?action=assignments&assignment_id=${assignmentId}`)
      const assignmentData = await assignmentRes.json()
      
      // Fetch submissions
      const submissionsRes = await fetch(`http://localhost/e-classroom/api/index.php?action=submissions&assignment_id=${assignmentId}`)
      const submissionsData = await submissionsRes.json()
      
      if (assignmentData.data && assignmentData.data.length > 0) {
        setAssignment(assignmentData.data[0])
      }
      setSubmissions(submissionsData.data || [])
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleGradeSubmission = async (submissionId: string) => {
    if (!score) {
      alert('Please enter a score')
      return
    }

    try {
      setSubmitting(true)
      
      const response = await fetch('http://localhost/e-classroom/api/index.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'grade-submission',
          submission_id: submissionId,
          score: parseInt(score),
          feedback: feedback
        })
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to grade submission')
      }

      // Reset form and refresh submissions
      setScore("")
      setFeedback("")
      setGradingSubmission(null)
      await fetchData()
      
    } catch (err: any) {
      alert(err.message || 'Failed to grade submission')
    } finally {
      setSubmitting(false)
    }
  }

  const downloadFile = (filePath: string) => {
    window.open(`http://localhost/e-classroom/api/index.php?action=download-file&file=${filePath}`, '_blank')
  }

  const formatDateTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleString()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading submissions...</p>
      </div>
    )
  }

  if (!assignment) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <p className="text-muted-foreground">Assignment not found</p>
        <Link href="/dashboard/lecturer/assignments">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Assignments
          </Button>
        </Link>
      </div>
    )
  }

  const gradedSubmissions = submissions.filter(s => s.score !== null && s.score !== undefined)
  const pendingSubmissions = submissions.filter(s => s.score === null || s.score === undefined)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/lecturer/assignments">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{assignment.title}</h1>
          <p className="text-muted-foreground">
            {assignment.class_name} - {assignment.module_name} • Due: {formatDateTime(assignment.due_date)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{submissions.length}</p>
              <p className="text-sm text-muted-foreground">Total Submissions</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{pendingSubmissions.length}</p>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">{gradedSubmissions.length}</p>
              <p className="text-sm text-muted-foreground">Graded</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-orange-600">
                {submissions.filter(s => s.is_late).length}
              </p>
              <p className="text-sm text-muted-foreground">Late Submissions</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {submissions.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No submissions yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {submissions.map((submission) => {
            const isGraded = submission.score !== null && submission.score !== undefined

            return (
              <Card key={submission.id} className={submission.is_late ? "border-orange-200" : ""}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {submission.student_name}
                      </CardTitle>
                      <CardDescription>
                        Student ID: {submission.student_number}
                      </CardDescription>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {isGraded ? (
                        <Badge variant="default" className="bg-accent text-accent-foreground">
                          {submission.score}/{assignment.max_score}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">Pending Review</Badge>
                      )}
                      {submission.is_late && (
                        <Badge variant="destructive" className="text-xs">
                          Late
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Submitted: {formatDateTime(submission.submitted_at)}</span>
                    </div>
                    
                    {submission.feedback && (
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-sm font-medium mb-1">Feedback:</p>
                        <p className="text-sm text-muted-foreground">{submission.feedback}</p>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => downloadFile(submission.file_path)}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      
                      {!isGraded && (
                        <Dialog
                          open={gradingSubmission === submission.id}
                          onOpenChange={(open) =>
                            setGradingSubmission(open ? submission.id : null)
                          }
                        >
                          <DialogTrigger asChild>
                            <Button size="sm">
                              <Star className="w-4 h-4 mr-2" />
                              Grade
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Grade Submission</DialogTitle>
                              <DialogDescription>
                                {submission.student_name} - {assignment.title}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="flex flex-col gap-4 mt-4">
                              <div className="flex flex-col gap-2">
                                <Label>Score (out of {assignment.max_score}) <span className="text-destructive">*</span></Label>
                                <Input
                                  type="number"
                                  min="0"
                                  max={assignment.max_score}
                                  placeholder={`0 - ${assignment.max_score}`}
                                  value={score}
                                  onChange={(e) => setScore(e.target.value)}
                                />
                              </div>
                              <div className="flex flex-col gap-2">
                                <Label>Feedback</Label>
                                <Input
                                  placeholder="Optional feedback for the student"
                                  value={feedback}
                                  onChange={(e) => setFeedback(e.target.value)}
                                />
                              </div>
                              <Button
                                onClick={() => handleGradeSubmission(submission.id)}
                                disabled={!score || submitting}
                              >
                                {submitting ? 'Grading...' : 'Submit Grade'}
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
    </div>
  )
}