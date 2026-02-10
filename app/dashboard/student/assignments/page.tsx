"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockEnrollments, mockAssignments, mockSubmissions } from "@/lib/mock-data"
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
import { Calendar, Upload, Check, FileText } from "lucide-react"
import type { AssignmentSubmission } from "@/lib/types"

export default function StudentAssignmentsPage() {
  const { user } = useAuth()
  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>(mockSubmissions)
  const [selectedFile, setSelectedFile] = useState<string>("")
  const [submittingAssignment, setSubmittingAssignment] = useState<string | null>(null)

  const myEnrollments = mockEnrollments.filter((e) => e.studentId === user?.id)
  const myClassIds = myEnrollments.map((e) => e.classId)
  const myClasses = mockClasses.filter((c) => myClassIds.includes(c.id))
  const myAssignments = mockAssignments.filter((a) => myClassIds.includes(a.classId))
  const mySubmissions = submissions.filter((s) => s.studentId === user?.id)

  const pendingAssignments = myAssignments.filter(
    (a) => !mySubmissions.some((s) => s.assignmentId === a.id)
  )
  const submittedAssignments = myAssignments.filter((a) =>
    mySubmissions.some((s) => s.assignmentId === a.id)
  )

  const handleSubmit = (assignmentId: string) => {
    if (!selectedFile || !user) return

    const newSubmission: AssignmentSubmission = {
      id: String(submissions.length + 1),
      assignmentId,
      studentId: user.id,
      fileUrl: `/submissions/${selectedFile}`,
      submittedAt: new Date().toISOString().split("T")[0],
    }

    setSubmissions([...submissions, newSubmission])
    setSelectedFile("")
    setSubmittingAssignment(null)
  }

  const getSubmission = (assignmentId: string) => {
    return mySubmissions.find((s) => s.assignmentId === assignmentId)
  }

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date()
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
              <p className="text-3xl font-bold text-foreground">{myAssignments.length}</p>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingAssignments.map((assignment) => {
                const cls = myClasses.find((c) => c.id === assignment.classId)
                const overdue = isOverdue(assignment.dueDate)

                return (
                  <Card key={assignment.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{assignment.title}</CardTitle>
                          <CardDescription>{cls?.name}</CardDescription>
                        </div>
                        <Badge variant={overdue ? "destructive" : "secondary"}>
                          {overdue ? "Overdue" : "Due Soon"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        {assignment.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Due: {new Date(assignment.dueDate).toLocaleDateString()}
                        </div>
                        <span>Total: {assignment.totalMarks} marks</span>
                      </div>
                      <Dialog
                        open={submittingAssignment === assignment.id}
                        onOpenChange={(open) =>
                          setSubmittingAssignment(open ? assignment.id : null)
                        }
                      >
                        <DialogTrigger asChild>
                          <Button className="w-full">
                            <Upload className="w-4 h-4 mr-2" />
                            Submit Assignment
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Submit Assignment</DialogTitle>
                            <DialogDescription>
                              {assignment.title} - {cls?.name}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="flex flex-col gap-4 mt-4">
                            <div className="flex flex-col gap-2">
                              <Label>Upload File</Label>
                              <Input
                                type="file"
                                onChange={(e) =>
                                  setSelectedFile(e.target.files?.[0]?.name || "")
                                }
                              />
                              <p className="text-xs text-muted-foreground">
                                Supported formats: PDF, DOC, DOCX, ZIP
                              </p>
                            </div>
                            <Button
                              onClick={() => handleSubmit(assignment.id)}
                              disabled={!selectedFile}
                            >
                              Submit
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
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
                <p className="text-muted-foreground">No submitted assignments yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {submittedAssignments.map((assignment) => {
                const cls = myClasses.find((c) => c.id === assignment.classId)
                const submission = getSubmission(assignment.id)

                return (
                  <Card key={assignment.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{assignment.title}</CardTitle>
                          <CardDescription>{cls?.name}</CardDescription>
                        </div>
                        {submission?.grade !== undefined ? (
                          <Badge variant="default" className="bg-accent text-accent-foreground">
                            {submission.grade}/{assignment.totalMarks}
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Pending Review</Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 p-3 bg-muted rounded-lg mb-4">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Submitted on{" "}
                          {new Date(submission?.submittedAt || "").toLocaleDateString()}
                        </span>
                      </div>
                      {submission?.feedback && (
                        <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                          <p className="text-sm font-medium text-foreground mb-1">Feedback</p>
                          <p className="text-sm text-muted-foreground">{submission.feedback}</p>
                        </div>
                      )}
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
