"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockAssignments, mockSubmissions, mockUsers } from "@/lib/mock-data"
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
import { Download, Check, Search } from "lucide-react"
import type { AssignmentSubmission } from "@/lib/types"

export default function LecturerSubmissionsPage() {
  const { user } = useAuth()
  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>(mockSubmissions)
  const [selectedAssignment, setSelectedAssignment] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [gradingSubmission, setGradingSubmission] = useState<AssignmentSubmission | null>(null)
  const [gradeValue, setGradeValue] = useState("")
  const [feedbackValue, setFeedbackValue] = useState("")

  const myClasses = mockClasses.filter((c) => c.lecturerId === user?.id)
  const myClassIds = myClasses.map((c) => c.id)
  const myAssignments = mockAssignments.filter((a) => myClassIds.includes(a.classId))
  const myAssignmentIds = myAssignments.map((a) => a.id)
  
  const filteredSubmissions = submissions.filter((s) => {
    const inMyAssignments = myAssignmentIds.includes(s.assignmentId)
    const matchesAssignment = selectedAssignment === "all" || s.assignmentId === selectedAssignment
    const student = mockUsers.find((u) => u.id === s.studentId)
    const matchesSearch =
      !searchQuery ||
      student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student?.ecNumber.toLowerCase().includes(searchQuery.toLowerCase())
    return inMyAssignments && matchesAssignment && matchesSearch
  })

  const handleGradeSubmission = () => {
    if (!gradingSubmission || !gradeValue) return
    
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === gradingSubmission.id
          ? { ...s, grade: parseInt(gradeValue), feedback: feedbackValue }
          : s
      )
    )
    setGradingSubmission(null)
    setGradeValue("")
    setFeedbackValue("")
  }

  const openGradingDialog = (submission: AssignmentSubmission) => {
    setGradingSubmission(submission)
    setGradeValue(submission.grade?.toString() || "")
    setFeedbackValue(submission.feedback || "")
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Submissions</h1>
        <p className="text-muted-foreground">Review and grade student submissions</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by student name or EC number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedAssignment} onValueChange={setSelectedAssignment}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Filter by assignment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Assignments</SelectItem>
            {myAssignments.map((assignment) => (
              <SelectItem key={assignment.id} value={assignment.id}>
                {assignment.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{filteredSubmissions.length}</p>
              <p className="text-sm text-muted-foreground">Total Submissions</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">
                {filteredSubmissions.filter((s) => s.grade !== undefined).length}
              </p>
              <p className="text-sm text-muted-foreground">Graded</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {filteredSubmissions.filter((s) => s.grade === undefined).length}
              </p>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {filteredSubmissions.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">No submissions found.</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Submission List</CardTitle>
            <CardDescription>Click on a submission to grade it</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {filteredSubmissions.map((submission) => {
                const assignment = myAssignments.find((a) => a.id === submission.assignmentId)
                const student = mockUsers.find((u) => u.id === submission.studentId)
                const cls = myClasses.find((c) => c.id === assignment?.classId)

                return (
                  <div
                    key={submission.id}
                    className="flex items-center justify-between p-4 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {student?.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{student?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {assignment?.title} - {cls?.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {submission.grade !== undefined ? (
                        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                          <Check className="w-3 h-3 mr-1" />
                          {submission.grade}/{assignment?.totalMarks}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">Pending</Badge>
                      )}
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" onClick={() => openGradingDialog(submission)}>
                            {submission.grade !== undefined ? "Edit Grade" : "Grade"}
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Grade Submission</DialogTitle>
                            <DialogDescription>
                              {student?.name} - {assignment?.title}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="flex flex-col gap-4 mt-4">
                            <div className="flex flex-col gap-2">
                              <Label>Grade (out of {assignment?.totalMarks})</Label>
                              <Input
                                type="number"
                                max={assignment?.totalMarks}
                                min={0}
                                value={gradeValue}
                                onChange={(e) => setGradeValue(e.target.value)}
                                placeholder="Enter grade"
                              />
                            </div>
                            <div className="flex flex-col gap-2">
                              <Label>Feedback (Optional)</Label>
                              <Textarea
                                value={feedbackValue}
                                onChange={(e) => setFeedbackValue(e.target.value)}
                                placeholder="Provide feedback to the student"
                                rows={4}
                              />
                            </div>
                            <Button onClick={handleGradeSubmission} disabled={!gradeValue}>
                              Save Grade
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
