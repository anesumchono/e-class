"use client"

import { useState } from "react"
import { mockLibraryResources } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, FolderOpen, BookOpen, CheckCircle } from "lucide-react"

interface Category {
  name: string
  resourceCount: number
  availableCount: number
}

export default function LibrarianCategoriesPage() {
  const [newCategory, setNewCategory] = useState("")

  const categories: Category[] = [...new Set(mockLibraryResources.map((r) => r.category))].map(
    (category) => {
      const resources = mockLibraryResources.filter((r) => r.category === category)
      return {
        name: category,
        resourceCount: resources.length,
        availableCount: resources.filter((r) => r.available).length,
      }
    }
  )

  const totalResources = mockLibraryResources.length

  const handleAddCategory = () => {
    if (!newCategory) return
    setNewCategory("")
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Categories</h1>
          <p className="text-muted-foreground">Organize library resources by category</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Category</DialogTitle>
              <DialogDescription>Create a new category for organizing resources.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col gap-2">
                <Label>Category Name</Label>
                <Input
                  placeholder="e.g., Data Science"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                />
              </div>
              <Button onClick={handleAddCategory} disabled={!newCategory}>
                Add Category
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">
                {mockLibraryResources.filter((r) => r.available).length}
              </p>
              <p className="text-sm text-muted-foreground">Available</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => {
          const availabilityPercent = (category.availableCount / category.resourceCount) * 100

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
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="w-4 h-4" />
                      Available
                    </div>
                    <span className="font-medium text-accent">{category.availableCount}</span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                      <span>Availability</span>
                      <span>{Math.round(availabilityPercent)}%</span>
                    </div>
                    <Progress value={availabilityPercent} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {categories.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <FolderOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Categories</h3>
            <p className="text-muted-foreground">Create your first category to organize resources.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
