"use client"

import { useState } from "react"
import { mockUsers, mockModules, mockSubjects } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { UserPlus, Search, Mail, BookOpen } from "lucide-react"
import type { User, Module } from "@/lib/types"

export default function LecturersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLecturer, setSelectedLecturer] = useState<User | null>(null)
  const [modules, setModules] = useState<Module[]>(mockModules)
  
  const lecturers = mockUsers.filter((u) => u.role === "lecturer")
  
  const filteredLecturers = lecturers.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.ecNumber.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getLecturerModules = (lecturerId: string) => {
    return modules.filter((m) => m.lecturerId === lecturerId)
  }

  const handleAssignModule = (moduleId: string, lecturerId: string) => {
    setModules((prev) =>
      prev.map((m) => (m.id === moduleId ? { ...m, lecturerId } : m))
    )
  }

  const unassignedModules = modules.filter((m) => !m.lecturerId)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Lecturers</h1>
          <p className="text-muted-foreground">Manage lecturers and assign modules</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="w-4 h-4 mr-2" />
              Add Lecturer
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Lecturer</DialogTitle>
              <DialogDescription>
                Enter the lecturer details to add them to the department.
              </DialogDescription>
            </DialogHeader>
            <form className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter full name" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="ecNumber">EC Number</Label>
                <Input id="ecNumber" placeholder="e.g., LEC003" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="lecturer@college.edu" />
              </div>
              <Button type="button" className="mt-2">
                Add Lecturer
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search lecturers by name or EC number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-foreground">All Lecturers</h2>
          {filteredLecturers.map((lecturer) => (
            <Card
              key={lecturer.id}
              className={`cursor-pointer transition-colors ${
                selectedLecturer?.id === lecturer.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedLecturer(lecturer)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-lg font-medium text-primary">
                        {lecturer.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{lecturer.name}</p>
                      <p className="text-sm text-muted-foreground">{lecturer.ecNumber}</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                        <Mail className="w-3 h-3" />
                        {lecturer.email}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <BookOpen className="w-4 h-4" />
                    {getLecturerModules(lecturer.id).length}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          {selectedLecturer ? (
            <Card>
              <CardHeader>
                <CardTitle>{selectedLecturer.name}</CardTitle>
                <CardDescription>
                  Assigned modules and module assignment
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">
                    Assigned Modules
                  </h3>
                  {getLecturerModules(selectedLecturer.id).length === 0 ? (
                    <p className="text-sm text-muted-foreground">No modules assigned yet.</p>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {getLecturerModules(selectedLecturer.id).map((module) => {
                        const subject = mockSubjects.find((s) => s.id === module.subjectId)
                        return (
                          <div
                            key={module.id}
                            className="flex items-center justify-between p-3 bg-muted rounded-lg"
                          >
                            <div>
                              <p className="font-medium text-foreground">{module.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {module.code} - {subject?.name}
                              </p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">
                    Assign New Module
                  </h3>
                  {unassignedModules.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      All modules have been assigned.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <Select
                        onValueChange={(moduleId) =>
                          handleAssignModule(moduleId, selectedLecturer.id)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a module to assign" />
                        </SelectTrigger>
                        <SelectContent>
                          {unassignedModules.map((module) => {
                            const subject = mockSubjects.find(
                              (s) => s.id === module.subjectId
                            )
                            return (
                              <SelectItem key={module.id} value={module.id}>
                                {module.name} ({subject?.name})
                              </SelectItem>
                            )
                          })}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">
                  Select a lecturer to view details and assign modules
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
