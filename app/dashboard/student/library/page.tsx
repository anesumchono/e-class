"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, BookOpen, Eye, Download } from "lucide-react"

interface LibraryResource {
  id: string
  title: string
  author: string
  category: string
  description: string
  file_path?: string
  url?: string
  created_at: string
}

export default function StudentLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [resources, setResources] = useState<LibraryResource[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch library resources
    const fetchResources = async () => {
      try {
        const response = await fetch('http://localhost/e-classroom/api/index.php?action=library-resources')
        const data = await response.json()
        setResources(data.data || [])
      } catch (error) {
        console.error('Error fetching resources:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchResources()
  }, [])

  const filteredResources = resources.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleViewResource = (resource: LibraryResource) => {
    const url = resource.file_path 
      ? `http://localhost/e-classroom/uploads/${resource.file_path}`
      : resource.url
    
    if (url) {
      window.open(url, '_blank')
    }
  }

  const handleDownload = (resource: LibraryResource) => {
    if (resource.file_path) {
      const link = document.createElement('a')
      link.href = `http://localhost/e-classroom/uploads/${resource.file_path}`
      link.download = resource.title
      link.click()
    } else if (resource.url) {
      window.open(resource.url, '_blank')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading library resources...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Library</h1>
        <p className="text-muted-foreground">Browse, view, and download library documents</p>
        <p className="text-sm text-blue-600 mt-1">
          📄 Click "View" to open files or "Download" to save them
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by title, author, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {filteredResources.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No resources found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((resource) => (
            <Card key={resource.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <BookOpen className="w-8 h-8 text-primary" />
                  <Badge variant="secondary">{resource.category}</Badge>
                </div>
                <CardTitle className="text-lg mt-2">{resource.title}</CardTitle>
                <CardDescription>
                  {resource.author && `By ${resource.author}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {resource.description}
                </p>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleViewResource(resource)}
                    className="flex-1"
                    variant="outline"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </Button>
                  <Button
                    onClick={() => handleDownload(resource)}
                    className="flex-1"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
