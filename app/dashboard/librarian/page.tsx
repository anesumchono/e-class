"use client"

import { useAuth } from "@/lib/auth-context"
import { mockLibraryResources } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Library, BookOpen, CheckCircle, XCircle, ArrowRight } from "lucide-react"

export default function LibrarianDashboard() {
  const { user } = useAuth()

  const totalResources = mockLibraryResources.length
  const availableResources = mockLibraryResources.filter((r) => r.available).length
  const unavailableResources = mockLibraryResources.filter((r) => !r.available).length

  const categories = [...new Set(mockLibraryResources.map((r) => r.category))]

  const stats = [
    {
      label: "Total Resources",
      value: totalResources,
      icon: Library,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Available",
      value: availableResources,
      icon: CheckCircle,
      color: "bg-accent/10 text-accent",
    },
    {
      label: "Checked Out",
      value: unavailableResources,
      icon: XCircle,
      color: "bg-destructive/10 text-destructive",
    },
    {
      label: "Categories",
      value: categories.length,
      icon: BookOpen,
      color: "bg-primary/10 text-primary",
    },
  ]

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
            <div className="flex flex-col gap-3">
              {mockLibraryResources.slice(0, 4).map((resource) => (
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
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      resource.available
                        ? "bg-accent/10 text-accent"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {resource.available ? "Available" : "Checked Out"}
                  </span>
                </div>
              ))}
            </div>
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
            <div className="flex flex-col gap-3">
              {categories.map((category) => {
                const count = mockLibraryResources.filter((r) => r.category === category).length
                const availableCount = mockLibraryResources.filter(
                  (r) => r.category === category && r.available
                ).length
                return (
                  <div key={category} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{category}</p>
                      <p className="text-sm text-muted-foreground">{count} resources</p>
                    </div>
                    <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                      {availableCount} available
                    </span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
