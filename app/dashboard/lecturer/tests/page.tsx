"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockTests } from "@/lib/mock-data"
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
import { Plus, Clock, HelpCircle, Trash2 } from "lucide-react"
import type { Test, TestQuestion } from "@/lib/types"

export default function LecturerTestsPage() {
  const { user } = useAuth()
  const [tests, setTests] = useState<Test[]>(mockTests)
  const [newTitle, setNewTitle] = useState("")
  const [newDescription, setNewDescription] = useState("")
  const [newDuration, setNewDuration] = useState("")
  const [newClassId, setNewClassId] = useState("")
  const [newStartTime, setNewStartTime] = useState("")
  const [newEndTime, setNewEndTime] = useState("")
  const [questions, setQuestions] = useState<Partial<TestQuestion>[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)

  const myClasses = mockClasses.filter((c) => c.lecturerId === user?.id)
  const myClassIds = myClasses.map((c) => c.id)
  const myTests = tests.filter((t) => myClassIds.includes(t.classId))

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: `q${questions.length + 1}`, question: "", type: "multiple_choice", options: ["", "", "", ""], marks: 10 },
    ])
  }

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index))
  }

  const updateQuestion = (index: number, field: keyof TestQuestion, value: string | string[] | number) => {
    setQuestions(
      questions.map((q, i) => (i === index ? { ...q, [field]: value } : q))
    )
  }

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    setQuestions(
      questions.map((q, i) => {
        if (i === questionIndex && q.options) {
          const newOptions = [...q.options]
          newOptions[optionIndex] = value
          return { ...q, options: newOptions }
        }
        return q
      })
    )
  }

  const handleCreateTest = () => {
    if (!newTitle || !newDescription || !newDuration || !newClassId || !newStartTime || !newEndTime) return
    if (questions.length === 0) return

    const totalMarks = questions.reduce((sum, q) => sum + (q.marks || 0), 0)
    
    const newTest: Test = {
      id: String(tests.length + 1),
      classId: newClassId,
      title: newTitle,
      description: newDescription,
      duration: parseInt(newDuration),
      totalMarks,
      startTime: newStartTime,
      endTime: newEndTime,
      questions: questions as TestQuestion[],
    }
    
    setTests([...tests, newTest])
    setNewTitle("")
    setNewDescription("")
    setNewDuration("")
    setNewClassId("")
    setNewStartTime("")
    setNewEndTime("")
    setQuestions([])
    setDialogOpen(false)
  }

  const getTestStatus = (test: Test) => {
    const now = new Date()
    const start = new Date(test.startTime)
    const end = new Date(test.endTime)
    
    if (now < start) return "upcoming"
    if (now > end) return "completed"
    return "active"
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Tests</h1>
          <p className="text-muted-foreground">Create and manage tests for your classes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Test
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Test</DialogTitle>
              <DialogDescription>
                Create a test with questions for your students.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Class</Label>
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
                  <Label>Duration (minutes)</Label>
                  <Input
                    type="number"
                    placeholder="30"
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <Label>Title</Label>
                <Input
                  placeholder="Test title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Test instructions"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Start Time</Label>
                  <Input
                    type="datetime-local"
                    value={newStartTime}
                    onChange={(e) => setNewStartTime(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>End Time</Label>
                  <Input
                    type="datetime-local"
                    value={newEndTime}
                    onChange={(e) => setNewEndTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground">Questions</h4>
                  <Button type="button" variant="outline" size="sm" onClick={addQuestion}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add Question
                  </Button>
                </div>

                {questions.map((q, qIndex) => (
                  <div key={qIndex} className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-sm font-medium text-foreground">Question {qIndex + 1}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive"
                        onClick={() => removeQuestion(qIndex)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Input
                        placeholder="Enter question"
                        value={q.question}
                        onChange={(e) => updateQuestion(qIndex, "question", e.target.value)}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Select
                          value={q.type}
                          onValueChange={(v) => updateQuestion(qIndex, "type", v)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                            <SelectItem value="true_false">True/False</SelectItem>
                            <SelectItem value="short_answer">Short Answer</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input
                          type="number"
                          placeholder="Marks"
                          value={q.marks}
                          onChange={(e) => updateQuestion(qIndex, "marks", parseInt(e.target.value))}
                        />
                      </div>
                      {q.type === "multiple_choice" && q.options && (
                        <div className="grid grid-cols-2 gap-2">
                          {q.options.map((opt, oIndex) => (
                            <Input
                              key={oIndex}
                              placeholder={`Option ${oIndex + 1}`}
                              value={opt}
                              onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                            />
                          ))}
                        </div>
                      )}
                      <Input
                        placeholder="Correct answer"
                        value={q.correctAnswer || ""}
                        onChange={(e) => updateQuestion(qIndex, "correctAnswer", e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleCreateTest}
                disabled={!newTitle || !newClassId || questions.length === 0}
              >
                Create Test
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {myTests.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">No tests created yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myTests.map((test) => {
            const cls = myClasses.find((c) => c.id === test.classId)
            const status = getTestStatus(test)

            return (
              <Card key={test.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{test.title}</CardTitle>
                      <CardDescription>{cls?.name}</CardDescription>
                    </div>
                    <Badge
                      variant={
                        status === "active"
                          ? "default"
                          : status === "upcoming"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {test.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {test.duration} mins
                    </div>
                    <div className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4" />
                      {test.questions.length} questions
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Total: {test.totalMarks} marks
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
