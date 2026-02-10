"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { mockClasses, mockEnrollments, mockNotes } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, FileText, Calendar, BookOpen } from "lucide-react"

export default function StudentNotesPage() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedClass, setSelectedClass] = useState<string>("all")

  const myEnrollments = mockEnrollments.filter((e) => e.studentId === user?.id)
  const myClassIds = myEnrollments.map((e) => e.classId)
  const myClasses = mockClasses.filter((c) => myClassIds.includes(c.id))
  const myNotes = mockNotes.filter((n) => myClassIds.includes(n.classId))

  const filteredNotes = myNotes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesClass = selectedClass === "all" || note.classId === selectedClass
    return matchesSearch && matchesClass
  })

  const groupedNotes = filteredNotes.reduce(
    (acc, note) => {
      const cls = myClasses.find((c) => c.id === note.classId)
      const className = cls?.name || "Unknown Class"
      if (!acc[className]) {
        acc[className] = []
      }
      acc[className].push(note)
      return acc
    },
    {} as Record<string, typeof myNotes>
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Notes</h1>
        <p className="text-muted-foreground">Access lecture notes from your classes</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by class" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Classes</SelectItem>
            {myClasses.map((cls) => (
              <SelectItem key={cls.id} value={cls.id}>
                {cls.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredNotes.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Notes Found</h3>
            <p className="text-muted-foreground">
              {searchQuery || selectedClass !== "all"
                ? "Try adjusting your search or filter."
                : "No notes have been shared in your classes yet."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-8">
          {Object.entries(groupedNotes).map(([className, notes]) => (
            <div key={className}>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">{className}</h2>
                <span className="text-sm text-muted-foreground">({notes.length} notes)</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {notes.map((note) => (
                  <Card key={note.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {new Date(note.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <CardTitle className="text-lg mt-3">{note.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="line-clamp-3">
                        {note.content}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
