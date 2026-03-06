"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { libraryAPI } from "@/lib/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { QuickActions } from "@/components/quick-actions"
import Link from "next/link"
import { Library, BookOpen, FolderOpen, ArrowRight, Plus } from "lucide-react"

export default function LibrarianDashboard() {
  const { user } = useAuth()
  const [resources, setResources] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchResources()
  }, [])

  const fetchResources = async () => {
    try {
      const response = await libraryAPI.getAll()
      const data = response.data.data || response.data || []
      setResources(data)
    } catch (err) {
      console.error('Error fetching resources:', err)
    } finally {
      setLoading(false)
    }
  }

  const totalResources = resources.length
  const categories = [...new Set(resources.map((r) => r.category))].filter(Boolean)

  const stats = [
    {
      label: "Total Resources",
      value: totalResources,
      icon: Library,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Available",
      value: totalResources,
      icon: BookOpen,
      color: "bg-accent/10 text-accent",
    },
    {
      label: "Checked Out",
      value: 0,
      icon: BookOpen,
      color: "bg-destructive/10 text-destructive",
    },
    {
      label: "Categories",
      value: categories.length,
      icon: FolderOpen,
      color: "bg-primary/10 text-primary",
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome, {user?.name}</h1>
        <p className="text-muted-foreground">Librarian Dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Resources</CardTitle>
              <CardDescription>Latest additions to the library</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/librarian/resources">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {resources.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No resources yet</p>
                <Button variant="outline" size="sm" className="mt-3" asChild>
                  <Link href="/dashboard/librarian/resources">Add Resource</Link>
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {resources.slice(0, 4).map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{resource.title}</p>
                        <p className="text-sm text-muted-foreground">{resource.author}</p>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-accent/10 text-accent">
                      {resource.category}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Categories</CardTitle>
              <CardDescription>Resource distribution by category</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/librarian/categories">
                Manage
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {categories.length === 0 ? (
              <div className="text-center py-8">
                <FolderOpen className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No categories yet</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {categories.slice(0, 3).map((category) => {
                  const count = resources.filter((r) => r.category === category).length
                  return (
                    <div key={category} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium text-foreground">{category}</p>
                        <p className="text-sm text-muted-foreground">{count} resources</p>
                      </div>
                      <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                        {count} available
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
