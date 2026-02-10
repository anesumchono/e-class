"use client"

import { useState, useEffect } from "react"
import { modulesAPI, subjectsAPI, usersAPI } from "@/lib/api"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Plus, Search, User, BookOpen, ChevronDown } from "lucide-react"
import type { Module } from "@/lib/types"

export default function ModulesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [modules, setModules] = useState<Module[]>([])
  const [subjects, setSubjects] = useState<any[]>([])
  const [lecturers, setLecturers] = useState<any[]>([])
  const [filterStatus, setFilterStatus] = useState<"all" | "assigned" | "unassigned">("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        console.log('Fetching modules data...')
        const [modulesRes, subjectsRes, usersRes] = await Promise.all([
          modulesAPI.getAll(),
          subjectsAPI.getAll(),
          usersAPI.getAll(),
        ])
        
        console.log('Modules response:', modulesRes.data)
        console.log('Subjects response:', subjectsRes.data)
        console.log('Users response:', usersRes.data)
        
        // Transform API response to match frontend expectations
        const transformedModules = modulesRes.data.map((m: any) => ({
          id: m.id,
          name: m.name,
          code: m.code,
          description: m.description,
          subjectId: m.subject_id,
          lecturerId: m.lecturer_id,
          isActive: m.is_active,
          activatedAt: m.activated_at,
          activatedBy: m.activated_by,
        }))
        
        const transformedSubjects = subjectsRes.data.map((s: any) => ({
          id: s.id,
          name: s.name,
          code: s.code,
          departmentId: s.department_id,
        }))
        
        setModules(transformedModules)
        setSubjects(transformedSubjects)
        setLecturers(usersRes.data.filter((u: any) => u.role === 'lecturer'))
        
        console.log('Transformed modules:', transformedModules)
        console.log('Transformed subjects:', transformedSubjects)
      } catch (err: any) {
        const errorMsg = err.response?.data?.message || err.message || 'Failed to load data'
        setError(errorMsg)
        console.error('Error fetching data:', err)
        console.error('Error details:', err.response?.data)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Group modules by subject
  const modulesBySubject = modules.reduce((acc, module) => {
    const subjectId = module.subjectId
    if (!acc[subjectId]) {
      acc[subjectId] = []
    }
    acc[subjectId].push(module)
    return acc
  }, {} as Record<string, Module[]>)

  // Filter subjects and modules
  const filteredSubjects = subjects.filter((subject) => {
    const subjectModules = modulesBySubject[subject.id] || []
    return subjectModules.some((m) => {
      const matchesSearch =
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        subject.name.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesFilter =
        filterStatus === "all" ||
        (filterStatus === "assigned" && m.lecturerId) ||
        (filterStatus === "unassigned" && !m.lecturerId)

      return matchesSearch && matchesFilter
    })
  })

  const getFilteredModulesForSubject = (subjectId: string) => {
    const subjectModules = modulesBySubject[subjectId] || []
    return subjectModules.filter((m) => {
      const matchesSearch =
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.code.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesFilter =
        filterStatus === "all" ||
        (filterStatus === "assigned" && m.lecturerId) ||
        (filterStatus === "unassigned" && !m.lecturerId)

      return matchesSearch && matchesFilter
    })
  }

  const handleAssignLecturer = async (moduleId: string, lecturerId: string) => {
    try {
      if (lecturerId === "unassigned") {
        // If unassigning, send null
        await modulesAPI.assignLecturer(moduleId, "")
        setModules((prev) =>
          prev.map((m) =>
            m.id === moduleId ? { ...m, lecturerId: undefined } : m
          )
        )
      } else {
        await modulesAPI.assignLecturer(moduleId, lecturerId)
        setModules((prev) =>
          prev.map((m) =>
            m.id === moduleId ? { ...m, lecturerId } : m
          )
        )
      }
    } catch (err: any) {
      console.error('Error assigning lecturer:', err)
      alert(err.response?.data?.message || 'Failed to assign lecturer')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading modules...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive mb-2">Error: {error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Modules</h1>
          <p className="text-muted-foreground">Manage modules and lecturer assignments</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Module
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Module</DialogTitle>
              <DialogDescription>
                Create a new module and optionally assign a lecturer.
              </DialogDescription>
            </DialogHeader>
            <form className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Module Name</Label>
                <Input id="name" placeholder="e.g., Trees and Graphs" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="code">Module Code</Label>
                <Input id="code" placeholder="e.g., CS202-M2" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject.id} value={subject.id}>
                        {subject.name} ({subject.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="lecturer">Lecturer (Optional)</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Assign a lecturer" />
                  </SelectTrigger>
                  <SelectContent>
                    {lecturers.map((lecturer) => (
                      <SelectItem key={lecturer.id} value={lecturer.id}>
                        {lecturer.name} ({lecturer.ecNumber})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button type="button" className="mt-2">
                Add Module
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search modules by name or code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select
          value={filterStatus}
          onValueChange={(v) => setFilterStatus(v as "all" | "assigned" | "unassigned")}
        >
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Modules</SelectItem>
            <SelectItem value="assigned">Assigned</SelectItem>
            <SelectItem value="unassigned">Unassigned</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Accordion type="multiple" className="w-full">
        {filteredSubjects.map((subject) => {
          const subjectModules = getFilteredModulesForSubject(subject.id)
          const assignedCount = subjectModules.filter((m) => m.lecturerId).length
          const totalCount = subjectModules.length

          return (
            <AccordionItem key={subject.id} value={subject.id}>
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center justify-between w-full pr-4">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <div className="text-left">
                      <p className="font-semibold">{subject.name}</p>
                      <p className="text-sm text-muted-foreground">{subject.code}</p>
                    </div>
                  </div>
                  <Badge variant="secondary">
                    {assignedCount}/{totalCount} Assigned
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  {subjectModules.map((module) => {
                    const lecturer = module.lecturerId
                      ? lecturers.find((u) => u.id === module.lecturerId)
                      : null

                    return (
                      <Card key={module.id}>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-lg">{module.name}</CardTitle>
                              <CardDescription>{module.code}</CardDescription>
                            </div>
                            <Badge variant={lecturer ? "default" : "destructive"}>
                              {lecturer ? "Assigned" : "Unassigned"}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-col gap-4">
                            {lecturer ? (
                              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                  <User className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-foreground">{lecturer.name}</p>
                                  <p className="text-xs text-muted-foreground">{lecturer.ecNumber}</p>
                                </div>
                              </div>
                            ) : null}
                            
                            <Select
                              value={module.lecturerId || "unassigned"}
                              onValueChange={(v) => handleAssignLecturer(module.id, v)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Assign or change lecturer" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="unassigned">Unassign</SelectItem>
                                {lecturers.map((lec) => (
                                  <SelectItem key={lec.id} value={lec.id}>
                                    {lec.name} ({lec.ecNumber})
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>

      {filteredSubjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No modules found.</p>
        </div>
      )}
    </div>
  )
}
