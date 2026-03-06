"use client"

import { useState, useEffect } from "react"
import { libraryAPI } from "@/lib/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { FolderOpen, BookOpen } from "lucide-react"

interface Category {
  name: string
  resourceCount: number
}

export default function LibrarianCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [totalResources, setTotalResources] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      setLoading(true)
      const response = await libraryAPI.getAll()
      const resources = response.data.data || response.data || []
      
      setTotalResources(resources.length)
      
      // Group by category
      const categoryMap = new Map<string, number>()
      resources.forEach((resource: any) => {
        const cat = resource.category || 'Uncategorized'
        categoryMap.set(cat, (categoryMap.get(cat) || 0) + 1)
      })
      
      const cats: Category[] = Array.from(categoryMap.entries()).map(([name, count]) => ({
        name,
        resourceCount: count
      }))
      
      setCategories(cats.sort((a, b) => b.resourceCount - a.resourceCount))
    } catch (err) {
      console.error('Error fetching categories:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading categories...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Categories</h1>
          <p className="text-muted-foreground">Library resources organized by subject</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{categories.length}</p>
              <p className="text-sm text-muted-foreground">Total Categories</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{totalResources}</p>
              <p className="text-sm text-muted-foreground">Total Resources</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {categories.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FolderOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Categories Yet</h3>
            <p className="text-muted-foreground">
              Add resources in the Resources tab to see categories here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => {
            const percentage = (category.resourceCount / totalResources) * 100

            return (
              <Card key={category.name} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FolderOpen className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-lg mt-3">{category.name}</CardTitle>
                  <CardDescription>
                    {category.resourceCount} resource{category.resourceCount !== 1 ? "s" : ""}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <BookOpen className="w-4 h-4" />
                        Total Resources
                      </div>
                      <span className="font-medium text-foreground">{category.resourceCount}</span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>Percentage of Library</span>
                        <span>{Math.round(percentage)}%</span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
