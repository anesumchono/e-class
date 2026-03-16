"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { usersAPI, modulesAPI, subjectsAPI } from "@/lib/api"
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
  const { user: currentUser } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLecturer, setSelectedLecturer] = useState<User | null>(null)
  const [lecturers, setLecturers] = useState<User[]>([])
  const [modules, setModules] = useState<Module[]>([])
  const [subjects, setSubjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        console.log('Current HOD User:', currentUser)
        console.log('HOD Faculty:', currentUser?.faculty)
        
        const [usersRes, modulesRes, subjectsRes] = await Promise.all([
          usersAPI.getAll(),
          modulesAPI.getAll(),
          subjectsAPI.getAll(),
        ])
        
        console.log('All users from API:', usersRes.data)
        
        // Filter lecturers by the same faculty as the HOD
        // API returns {data: [...]} so we need usersRes.data.data
        const allUsers = usersRes.data.data || usersRes.data || []
        const allLecturers = allUsers.filter((u: any) => u.role === 'lecturer')
        console.log('All lecturers:', allLecturers)
        
        const sameFacultyLecturers = currentUser?.faculty 
          ? allLecturers.filter((l: any) => {
              const facultyMatch = l.faculty?.toLowerCase().trim() === currentUser.faculty?.toLowerCase().trim()
              // For Secondary faculty, also match by subject if HOD has a subject
              if (currentUser.faculty?.toLowerCase() === 'secondary' && currentUser.subject) {
                return facultyMatch && l.subject?.toLowerCase().trim() === currentUser.subject?.toLowerCase().trim()
              }
              return facultyMatch
            })
          : allLecturers
        
        console.log('Same faculty lecturers:', sameFacultyLecturers)
        
        // Transform modules - API returns {data: [...]}
        const modulesData = modulesRes.data.data || modulesRes.data || []
        const transformedModules = modulesData.map((m: any) => ({
          id: m.id,
          name: m.name,
          code: m.code,
          description: m.description,
          subjectId: m.subject_id,
          lecturerId: m.lecturer_id,
          isActive: m.is_active,
        }))
        
        setLecturers(sameFacultyLecturers)
        setModules(transformedModules)
        setSubjects(subjectsRes.data.data || subjectsRes.data || [])
        
        console.log('HOD Faculty:', currentUser?.faculty)
        console.log('Filtered Lecturers:', sameFacultyLecturers)
      } catch (err: any) {
        const errorMsg = err.response?.data?.message || err.message || 'Failed to load data'
        setError(errorMsg)
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [currentUser])
  
  const filteredLecturers = lecturers.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.ecNumber || '').toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getLecturerModules = (lecturerId: string) => {
    return modules.filter((m) => m.lecturerId === lecturerId)
  }

  const handleAssignModule = async (moduleId: string, lecturerId: string) => {
    try {
      await modulesAPI.assignLecturer(moduleId, lecturerId)
      setModules((prev) =>
        prev.map((m) => (m.id === moduleId ? { ...m, lecturerId } : m))
      )
    } catch (err: any) {
      console.error('Error assigning module:', err)
      alert(err.response?.data?.message || 'Failed to assign module')
    }
  }

  const unassignedModules = modules.filter((m) => !m.lecturerId)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading lecturers...</p>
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
          <h1 className="text-2xl font-bold text-foreground">Lecturers</h1>
          <p className="text-muted-foreground">
            Manage lecturers in {currentUser?.faculty || 'your'} faculty and assign modules
          </p>
        </div>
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

      {filteredLecturers.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No lecturers found in {currentUser?.faculty || 'your'} faculty.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-foreground">
              All Lecturers ({filteredLecturers.length})
            </h2>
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
                        {lecturer.faculty && (
                          <p className="text-xs text-blue-600 mt-1">Faculty: {lecturer.faculty}</p>
                        )}
                        {(lecturer as any).subject && (
                          <p className="text-xs text-green-600 mt-1">Subject: {(lecturer as any).subject}</p>
                        )}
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
                          const subject = subjects.find((s) => s.id === module.subjectId)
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
                              const subject = subjects.find(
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
      )}
    </div>
  )
}
