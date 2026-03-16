"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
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
import { Plus, Search, User, BookOpen } from "lucide-react"

interface Module {
  id: string
  name: string
  code: string
  faculty: string
  description?: string
  lecturer_id?: string
  lecturer_name?: string
  is_active: boolean
}

interface Lecturer {
  id: string
  name: string
  ec_number: string
  faculty: string
}

export default function ModulesPage() {
  const { user: currentUser } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [modules, setModules] = useState<Module[]>([])
  const [lecturers, setLecturers] = useState<Lecturer[]>([])
  const [filterStatus, setFilterStatus] = useState<"all" | "assigned" | "unassigned">("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // New module form state
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newModuleName, setNewModuleName] = useState("")
  const [newModuleCode, setNewModuleCode] = useState("")
  const [newModuleLecturer, setNewModuleLecturer] = useState("")
  const [newModuleDescription, setNewModuleDescription] = useState("")
  const [submitting, setSubmitting] = useState(false)

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        console.log('Fetching modules and users data...')
        const [modulesRes, usersRes] = await Promise.all([
          fetch('http://localhost/e-classroom/api/index.php?action=modules'),
          fetch('http://localhost/e-classroom/api/index.php?action=users')
        ])
        
        const modulesData = await modulesRes.json()
        const usersData = await usersRes.json()
        
        console.log('Modules response:', modulesData)
        console.log('Users response:', usersData)
        
        // Extract data arrays
        const allModules = modulesData.data || []
        const allUsers = usersData.data || []
        
        // Filter modules by HOD's faculty
        const facultyModules = allModules.filter((m: any) => 
          m.faculty?.toLowerCase() === currentUser?.faculty?.toLowerCase()
        )
        
        // Filter lecturers by HOD's faculty
        const facultyLecturers = allUsers.filter((u: any) => 
          u.role === 'lecturer' && u.faculty?.toLowerCase() === currentUser?.faculty?.toLowerCase()
        )
        
        setModules(facultyModules)
        setLecturers(facultyLecturers)
        
        console.log('Faculty modules:', facultyModules)
        console.log('Faculty lecturers:', facultyLecturers)
      } catch (err: any) {
        const errorMsg = err.message || 'Failed to load data'
        setError(errorMsg)
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }

    if (currentUser?.faculty) {
      fetchData()
    }
  }, [currentUser])

  const handleCreateModule = async () => {
    if (!newModuleName || !newModuleCode) {
      alert('Please fill in module name and code')
      return
    }

    try {
      setSubmitting(true)
      
      const response = await fetch('http://localhost/e-classroom/api/index.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create-module',
          name: newModuleName,
          code: newModuleCode,
          faculty: currentUser?.faculty, // Use HOD's faculty
          lecturer_id: (newModuleLecturer && newModuleLecturer !== 'none') ? newModuleLecturer : null,
          description: newModuleDescription || null
        })
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create module')
      }

      // Reset form
      setNewModuleName("")
      setNewModuleCode("")
      setNewModuleLecturer("")
      setNewModuleDescription("")
      setIsDialogOpen(false)
      
      // Refresh modules list by refetching data
      const fetchData = async () => {
        try {
          setLoading(true)
          const [modulesRes, usersRes] = await Promise.all([
            fetch('http://localhost/e-classroom/api/index.php?action=modules'),
            fetch('http://localhost/e-classroom/api/index.php?action=users')
          ])
          
          const modulesData = await modulesRes.json()
          const usersData = await usersRes.json()
          
          const allModules = modulesData.data || []
          const allUsers = usersData.data || []
          
          const facultyModules = allModules.filter((m: any) => 
            m.faculty?.toLowerCase() === currentUser?.faculty?.toLowerCase()
          )
          
          const facultyLecturers = allUsers.filter((u: any) => 
            u.role === 'lecturer' && u.faculty?.toLowerCase() === currentUser?.faculty?.toLowerCase()
          )
          
          setModules(facultyModules)
          setLecturers(facultyLecturers)
        } catch (err) {
          console.error('Error refreshing data:', err)
        } finally {
          setLoading(false)
        }
      }
      
      await fetchData()
    } catch (err: any) {
      alert(err.message || 'Failed to create module')
    } finally {
      setSubmitting(false)
    }
  }

  const handleAssignLecturer = async (moduleId: string, lecturerId: string) => {
    try {
      const response = await fetch('http://localhost/e-classroom/api/index.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'assign-lecturer',
          module_id: moduleId,
          lecturer_id: lecturerId === "unassigned" ? "" : lecturerId
        })
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to assign lecturer')
      }

      // Update local state
      setModules((prev) =>
        prev.map((m) =>
          m.id === moduleId 
            ? { 
                ...m, 
                lecturer_id: lecturerId === "unassigned" ? undefined : lecturerId,
                lecturer_name: lecturerId === "unassigned" ? undefined : lecturers.find(l => l.id === lecturerId)?.name
              } 
            : m
        )
      )
    } catch (err: any) {
      console.error('Error assigning lecturer:', err)
      alert(err.message || 'Failed to assign lecturer')
    }
  }

  // Filter modules based on search and status
  const filteredModules = modules.filter((module) => {
    const matchesSearch =
      module.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      module.code.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "assigned" && module.lecturer_id) ||
      (filterStatus === "unassigned" && !module.lecturer_id)

    return matchesSearch && matchesFilter
  })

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
          <p className="text-muted-foreground">
            Manage {currentUser?.faculty} modules and lecturer assignments
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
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
                Create a new module for {currentUser?.faculty} department and optionally assign a lecturer.
              </DialogDescription>
            </DialogHeader>
            <form className="flex flex-col gap-4 mt-4" onSubmit={(e) => { e.preventDefault(); handleCreateModule(); }}>
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Module Name <span className="text-destructive">*</span></Label>
                <Input 
                  id="name" 
                  placeholder="e.g., Physical Geography" 
                  value={newModuleName}
                  onChange={(e) => setNewModuleName(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="code">Module Code <span className="text-destructive">*</span></Label>
                <Input 
                  id="code" 
                  placeholder="e.g., GEO101" 
                  value={newModuleCode}
                  onChange={(e) => setNewModuleCode(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="lecturer">Assign Lecturer (Optional)</Label>
                <Select value={newModuleLecturer} onValueChange={setNewModuleLecturer}>
                  <SelectTrigger>
                    <SelectValue placeholder={`Select a lecturer from ${currentUser?.faculty}`} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None (Assign Later)</SelectItem>
                    {lecturers.map((lecturer) => (
                      <SelectItem key={lecturer.id} value={lecturer.id}>
                        {lecturer.name} ({lecturer.ec_number})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Input 
                  id="description" 
                  placeholder="Brief description of the module" 
                  value={newModuleDescription}
                  onChange={(e) => setNewModuleDescription(e.target.value)}
                />
              </div>
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Creating...' : 'Add Module'}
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredModules.map((module) => {
          const lecturer = module.lecturer_id
            ? lecturers.find((l) => l.id === module.lecturer_id)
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
                  {module.description && (
                    <p className="text-sm text-muted-foreground">
                      {module.description}
                    </p>
                  )}
                  
                  {lecturer ? (
                    <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{lecturer.name}</p>
                        <p className="text-xs text-muted-foreground">EC: {lecturer.ec_number}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 bg-muted/50 rounded-lg border-2 border-dashed">
                      <p className="text-sm text-muted-foreground text-center">
                        No lecturer assigned
                      </p>
                    </div>
                  )}
                  
                  <Select
                    value={module.lecturer_id || "unassigned"}
                    onValueChange={(v) => handleAssignLecturer(module.id, v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Assign or change lecturer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned">Unassign</SelectItem>
                      {lecturers.map((lec) => (
                        <SelectItem key={lec.id} value={lec.id}>
                          {lec.name} (EC: {lec.ec_number})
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

      {filteredModules.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground mb-2">No modules found</p>
          <p className="text-muted-foreground mb-4">
            {modules.length === 0 
              ? `No modules created for ${currentUser?.faculty} yet.`
              : "No modules match your search criteria."
            }
          </p>
          {modules.length === 0 && (
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create First Module
            </Button>
          )}
        </div>
      )}
    </div>
  )
}