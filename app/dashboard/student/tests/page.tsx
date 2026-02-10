"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockEnrollments, mockTests } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Clock, HelpCircle, Calendar, Play } from "lucide-react"
import type { Test, TestSubmission } from "@/lib/types"

export default function StudentTestsPage() {
  const { user } = useAuth()
  const [testSubmissions, setTestSubmissions] = useState<TestSubmission[]>([])
  const [activeTest, setActiveTest] = useState<Test | null>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [testStarted, setTestStarted] = useState(false)

  const myEnrollments = mockEnrollments.filter((e) => e.studentId === user?.id)
  const myClassIds = myEnrollments.map((e) => e.classId)
  const myClasses = mockClasses.filter((c) => myClassIds.includes(c.id))
  const myTests = mockTests.filter((t) => myClassIds.includes(t.classId))

  const getTestStatus = (test: Test) => {
    const now = new Date()
    const start = new Date(test.startTime)
    const end = new Date(test.endTime)

    if (testSubmissions.some((s) => s.testId === test.id && s.studentId === user?.id)) {
      return "completed"
    }
    if (now < start) return "upcoming"
    if (now > end) return "expired"
    return "available"
  }

  const handleStartTest = (test: Test) => {
    setActiveTest(test)
    setAnswers({})
    setTestStarted(true)
  }

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }))
  }

  const handleSubmitTest = () => {
    if (!activeTest || !user) return

    const answersArray = Object.entries(answers).map(([questionId, answer]) => ({
      questionId,
      answer,
    }))

    let score = 0
    for (const q of activeTest.questions) {
      const studentAnswer = answers[q.id]
      if (studentAnswer?.toLowerCase() === q.correctAnswer.toLowerCase()) {
        score += q.marks
      }
    }

    const newSubmission: TestSubmission = {
      id: String(testSubmissions.length + 1),
      testId: activeTest.id,
      studentId: user.id,
      answers: answersArray,
      submittedAt: new Date().toISOString(),
      score,
    }

    setTestSubmissions([...testSubmissions, newSubmission])
    setActiveTest(null)
    setTestStarted(false)
    setAnswers({})
  }

  const getSubmission = (testId: string) => {
    return testSubmissions.find((s) => s.testId === testId && s.studentId === user?.id)
  }

  const upcomingTests = myTests.filter((t) => getTestStatus(t) === "upcoming")
  const availableTests = myTests.filter((t) => getTestStatus(t) === "available")
  const completedTests = myTests.filter((t) => getTestStatus(t) === "completed")

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Tests</h1>
        <p className="text-muted-foreground">View and take your tests</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{availableTests.length}</p>
              <p className="text-sm text-muted-foreground">Available Now</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{upcomingTests.length}</p>
              <p className="text-sm text-muted-foreground">Upcoming</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">{completedTests.length}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {availableTests.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Available Tests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableTests.map((test) => {
              const cls = myClasses.find((c) => c.id === test.classId)

              return (
                <Card key={test.id} className="border-primary/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{test.title}</CardTitle>
                        <CardDescription>{cls?.name}</CardDescription>
                      </div>
                      <Badge className="bg-primary text-primary-foreground">Available</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{test.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {test.duration} mins
                      </div>
                      <div className="flex items-center gap-1">
                        <HelpCircle className="w-4 h-4" />
                        {test.questions.length} questions
                      </div>
                    </div>
                    <Button className="w-full" onClick={() => handleStartTest(test)}>
                      <Play className="w-4 h-4 mr-2" />
                      Start Test
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {upcomingTests.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Tests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingTests.map((test) => {
              const cls = myClasses.find((c) => c.id === test.classId)

              return (
                <Card key={test.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{test.title}</CardTitle>
                        <CardDescription>{cls?.name}</CardDescription>
                      </div>
                      <Badge variant="secondary">Upcoming</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Starts: {new Date(test.startTime).toLocaleString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {completedTests.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Completed Tests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {completedTests.map((test) => {
              const cls = myClasses.find((c) => c.id === test.classId)
              const submission = getSubmission(test.id)

              return (
                <Card key={test.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{test.title}</CardTitle>
                        <CardDescription>{cls?.name}</CardDescription>
                      </div>
                      <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                        {submission?.score}/{test.totalMarks}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Completed on {new Date(submission?.submittedAt || "").toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      <Dialog open={testStarted} onOpenChange={(open) => !open && setTestStarted(false)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{activeTest?.title}</DialogTitle>
            <DialogDescription>
              Duration: {activeTest?.duration} minutes | Total: {activeTest?.totalMarks} marks
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-6 mt-4">
            {activeTest?.questions.map((question, index) => (
              <div key={question.id} className="p-4 border border-border rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <p className="font-medium text-foreground">
                    {index + 1}. {question.question}
                  </p>
                  <span className="text-xs text-muted-foreground">{question.marks} marks</span>
                </div>

                {question.type === "multiple_choice" && question.options && (
                  <RadioGroup
                    value={answers[question.id] || ""}
                    onValueChange={(v) => handleAnswer(question.id, v)}
                  >
                    {question.options.map((option, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <RadioGroupItem value={option} id={`${question.id}-${i}`} />
                        <Label htmlFor={`${question.id}-${i}`}>{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

                {question.type === "true_false" && (
                  <RadioGroup
                    value={answers[question.id] || ""}
                    onValueChange={(v) => handleAnswer(question.id, v)}
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="true" id={`${question.id}-true`} />
                      <Label htmlFor={`${question.id}-true`}>True</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="false" id={`${question.id}-false`} />
                      <Label htmlFor={`${question.id}-false`}>False</Label>
                    </div>
                  </RadioGroup>
                )}

                {question.type === "short_answer" && (
                  <Input
                    placeholder="Type your answer"
                    value={answers[question.id] || ""}
                    onChange={(e) => handleAnswer(question.id, e.target.value)}
                  />
                )}
              </div>
            ))}

            <Button onClick={handleSubmitTest} className="w-full">
              Submit Test
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
