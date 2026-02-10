"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockAssignments, mockSubmissions } from "@/lib/mock-data"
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
import { Plus, Calendar, Upload } from "lucide-react"
import type { Assignment } from "@/lib/types"

export default function LecturerAssignmentsPage() {
  const { user } = useAuth()
  const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments)
  const [newTitle, setNewTitle] = useState("")
  const [newDescription, setNewDescription] = useState("")
  const [newDueDate, setNewDueDate] = useState("")
  const [newTotalMarks, setNewTotalMarks] = useState("")
  const [newClassId, setNewClassId] = useState("")

  const myClasses = mockClasses.filter((c) => c.lecturerId === user?.id)
  const myClassIds = myClasses.map((c) => c.id)
  const myAssignments = assignments.filter((a) => myClassIds.includes(a.classId))

  const handleCreateAssignment = () => {
    if (!newTitle || !newDescription || !newDueDate || !newTotalMarks || !newClassId) return
    
    const newAssignment: Assignment = {
      id: String(assignments.length + 1),
      classId: newClassId,
      title: newTitle,
      description: newDescription,
      dueDate: newDueDate,
      totalMarks: parseInt(newTotalMarks),
      createdAt: new Date().toISOString().split("T")[0],
    }
    
    setAssignments([...assignments, newAssignment])
    setNewTitle("")
    setNewDescription("")
    setNewDueDate("")
    setNewTotalMarks("")
    setNewClassId("")
  }

  const getSubmissionCount = (assignmentId: string) => {
    return mockSubmissions.filter((s) => s.assignmentId === assignmentId).length
  }

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
          <p className="text-muted-foreground">Create and manage assignments for your classes</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Assignment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Assignment</DialogTitle>
              <DialogDescription>
                Create an assignment for one of your classes.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="class">Class</Label>
                <Select value={newClassId} onValueChange={setNewClassId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {myClasses.map((cls) => (
                      <SelectItem key={cls.id} value={cls.id}>
                        {cls.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Assignment title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Assignment instructions and requirements"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="totalMarks">Total Marks</Label>
                  <Input
                    id="totalMarks"
                    type="number"
                    placeholder="100"
                    value={newTotalMarks}
                    onChange={(e) => setNewTotalMarks(e.target.value)}
                  />
                </div>
              </div>
              <Button
                onClick={handleCreateAssignment}
                disabled={!newTitle || !newDescription || !newDueDate || !newTotalMarks || !newClassId}
              >
                Create Assignment
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {myAssignments.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">No assignments created yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myAssignments.map((assignment) => {
            const cls = myClasses.find((c) => c.id === assignment.classId)
            const submissionCount = getSubmissionCount(assignment.id)
            const overdue = isOverdue(assignment.dueDate)

            return (
              <Card key={assignment.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{assignment.title}</CardTitle>
                      <CardDescription>{cls?.name}</CardDescription>
                    </div>
                    <Badge variant={overdue ? "destructive" : "default"}>
                      {overdue ? "Overdue" : "Active"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {assignment.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {new Date(assignment.dueDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Upload className="w-4 h-4" />
                      {submissionCount} submissions
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Total: {assignment.totalMarks} marks
                    </span>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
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
