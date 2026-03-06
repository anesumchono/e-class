"use client"

import { useState, useEffect } from "react"
import { libraryAPI } from "@/lib/api"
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Plus, Search, BookOpen, User, Trash2, Upload, FileText } from "lucide-react"

interface LibraryResource {
  id: string
  title: string
  author: string
  category: string
  description?: string
  file_path?: string
  url?: string
  created_at?: string
}

interface Department {
  id: string
  name: string
}

export default function LibrarianResourcesPage() {
  const [resources, setResources] = useState<LibraryResource[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  
  // Form state
  const [newTitle, setNewTitle] = useState("")
  const [newAuthor, setNewAuthor] = useState("")
  const [newCategory, setNewCategory] = useState("")
  const [newDescription, setNewDescription] = useState("")
  const [newUrl, setNewUrl] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Fetch resources and departments
  useEffect(() => {
    fetchResources()
    fetchDepartments()
  }, [])

  const fetchDepartments = async () => {
    try {
      const response = await fetch('http://localhost/e-classroom/api/index.php?action=departments')
      const data = await response.json()
      const depts = data.data || []
      
      // Create organized categories: Secondary subjects, ECD, Primary
      const organizedDepts = [
        { id: 'primary', name: 'Primary' },
        { id: 'ecd', name: 'Early Childhood Development' },
        ...depts.map((dept: any) => ({ id: dept.id, name: `Secondary - ${dept.name}` }))
      ]
      
      setDepartments(organizedDepts)
    } catch (err) {
      console.error('Error fetching departments:', err)
    }
  }

  const fetchResources = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await libraryAPI.getAll()
      const data = response.data.data || response.data || []
      setResources(data)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load resources')
      console.error('Error fetching resources:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === "all" || resource.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const handleAddResource = async () => {
    if (!newTitle || !newAuthor || !newCategory) {
      alert('Please fill in all required fields')
      return
    }

    if (!selectedFile && !newUrl) {
      alert('Please either upload a file or provide a URL')
      return
    }

    try {
      setSubmitting(true)
      
      let filePath = null
      
      // Upload file if selected
      if (selectedFile) {
        console.log('Uploading file:', selectedFile.name)
        
        const formData = new FormData()
        formData.append('file', selectedFile)
        
        const uploadResponse = await fetch('http://localhost/e-classroom/upload-file.php', {
          method: 'POST',
          body: formData,
        })
        
        console.log('Upload response status:', uploadResponse.status)
        
        const uploadData = await uploadResponse.json()
        console.log('Upload response data:', uploadData)
        
        if (!uploadResponse.ok || !uploadData.success) {
          throw new Error(uploadData.error || 'File upload failed')
        }
        
        filePath = uploadData.file_path
        console.log('File uploaded successfully:', filePath)
      }

      console.log('Creating library resource...')
      await libraryAPI.create({
        title: newTitle,
        author: newAuthor,
        category: newCategory,
        description: newDescription,
        url: newUrl || null,
        file_path: filePath || null,
      })

      // Reset form
      setNewTitle("")
      setNewAuthor("")
      setNewCategory("")
      setNewDescription("")
      setNewUrl("")
      setSelectedFile(null)
      setIsDialogOpen(false)
      
      // Refresh list
      await fetchResources()
      
      alert('Resource added successfully!')
    } catch (err: any) {
      console.error('Error adding resource:', err)
      const errorMessage = err.message || err.response?.data?.message || 'Failed to add resource'
      alert('Error: ' + errorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteResource = async (id: string) => {
    try {
      await libraryAPI.delete(id)
      setDeleteId(null)
      await fetchResources()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete resource')
      console.error('Error deleting resource:', err)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading resources...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Library Resources</h1>
          <p className="text-muted-foreground">Manage books and educational resources</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Resource
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Resource</DialogTitle>
              <DialogDescription>Add a new book or resource to the library.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label>Title <span className="text-destructive">*</span></Label>
                  <Input
                    placeholder="Resource title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Author <span className="text-destructive">*</span></Label>
                  <Input
                    placeholder="Author name"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <Label>Category (Department) <span className="text-destructive">*</span></Label>
                <Select value={newCategory} onValueChange={setNewCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Primary">Primary</SelectItem>
                    <SelectItem value="Early Childhood Development">Early Childhood Development</SelectItem>
                    {departments
                      .filter(dept => dept.name.startsWith('Secondary'))
                      .map((dept) => (
                        <SelectItem key={dept.id} value={dept.name}>
                          {dept.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Brief description of the resource"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label>Upload File (PDF, DOCX, etc.)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.txt,.epub"
                    className="cursor-pointer"
                  />
                  {selectedFile && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {selectedFile.name}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Accepted formats: PDF, DOC, DOCX, TXT, EPUB
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <Label>Or provide URL</Label>
                <Input
                  placeholder="https://example.com/resource.pdf"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                />
              </div>

              <Button 
                onClick={handleAddResource} 
                disabled={!newTitle || !newAuthor || !newCategory || submitting}
              >
                {submitting ? 'Adding...' : 'Add Resource'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="Primary">Primary</SelectItem>
            <SelectItem value="Early Childhood Development">Early Childhood Development</SelectItem>
            {departments
              .filter(dept => dept.name.startsWith('Secondary'))
              .map((dept) => (
                <SelectItem key={dept.id} value={dept.name}>
                  {dept.name}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{resources.length}</p>
              <p className="text-sm text-muted-foreground">Total Resources</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">
                {filteredResources.length}
              </p>
              <p className="text-sm text-muted-foreground">Filtered Results</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">
                {new Set(resources.map(r => r.category)).size}
              </p>
              <p className="text-sm text-muted-foreground">Categories</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {error && (
        <Card className="border-destructive">
          <CardContent className="p-4">
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {filteredResources.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">
              {searchQuery || filterCategory !== "all" 
                ? "No resources found matching your filters." 
                : "No resources yet. Click 'Add Resource' to get started."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Resource List</CardTitle>
            <CardDescription>Manage your library collection</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {filteredResources.map((resource) => (
                <div
                  key={resource.id}
                  className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{resource.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <User className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm text-muted-foreground truncate">{resource.author}</span>
                      </div>
                      {resource.description && (
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                          {resource.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {resource.category}
                        </Badge>
                        {resource.file_path && (
                          <Badge variant="outline" className="text-xs flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            File attached
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10 flex-shrink-0"
                    onClick={() => setDeleteId(resource.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Resource</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this resource? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && handleDeleteResource(deleteId)}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
