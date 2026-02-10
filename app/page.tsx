"use client"

import React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useAuth, getRoleDashboardPath } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("")
  const [password, setPassword] = useState("")
  const [faculty, setFaculty] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState<string | React.ReactNode>("")
  const [isLoading, setIsLoading] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [isStaff, setIsStaff] = useState(false) // Track if logging in as staff
  const { login, getSavedIdentifier } = useAuth()
  const router = useRouter()

  // Detect if identifier looks like staff EC number
  React.useEffect(() => {
    const isStaffFormat = identifier && !identifier.match(/^STU\d+$/i)
    setIsStaff(isStaffFormat)
  }, [identifier])

  // Load saved identifier on mount
  React.useEffect(() => {
    const savedId = getSavedIdentifier()
    if (savedId) {
      setIdentifier(savedId)
      setRememberMe(true)
    }
  }, [getSavedIdentifier])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const success = await login(identifier, password, rememberMe, isStaff ? faculty : undefined)
      if (success) {
        // Get user from localStorage (set by auth context)
        const userStr = localStorage.getItem('user')
        if (userStr) {
          const user = JSON.parse(userStr)
          router.push(getRoleDashboardPath(user.role))
        }
      } else {
        setError("Invalid credentials")
      }
    } catch (err: any) {
      console.error('Login error:', err)
      
      // Check for specific error types
      if (err.response?.status === 404 && err.response?.data?.error_type === 'student_not_found') {
        setError(
          <span>
            Student not found. Please{" "}
            <a href="/register" className="underline font-semibold hover:text-red-700">
              register here
            </a>
          </span>
        )
      } else if (err.response?.status === 404 && err.response?.data?.error_type === 'staff_not_found') {
        setError(
          <span>
            Staff member not found. Please check your EC number and faculty, or{" "}
            <a href="/register/staff" className="underline font-semibold hover:text-red-700">
              register here
            </a>
          </span>
        )
      } else if (err.response?.status === 422 && err.response?.data?.error_type === 'faculty_required') {
        setError("Faculty is required for staff login")
      } else if (err.response?.status === 403 && err.response?.data?.error_type === 'registration_incomplete') {
        setError(
          <span>
            Registration incomplete. Please{" "}
            <a href="/register" className="underline font-semibold hover:text-red-700">
              complete your registration
            </a>
          </span>
        )
      } else {
        setError(err.response?.data?.message || "An error occurred. Please try again.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Green and Gold Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-green-500 to-yellow-500" />
      
      {/* College Image - Fit to Screen */}
      {!imageError && (
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/college-bg.jpg"
            alt="College Background"
            fill
            className="object-cover"
            priority
            onError={() => setImageError(true)}
          />
        </div>
      )}
      
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-md p-4">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-3 mb-2 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-2xl">
            <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Masvingo Teachers College</h1>
              <p className="text-sm text-gray-600">E-Classroom Platform</p>
            </div>
          </div>
        </div>

        <Card className="shadow-2xl backdrop-blur-sm bg-white/95">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>
              Enter your EC Number and password to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
              
              <div className="flex flex-col gap-2">
                <Label htmlFor="identifier">
                  {isStaff ? "EC Number" : "Student ID or EC Number"}
                </Label>
                <Input
                  id="identifier"
                  type="text"
                  placeholder={isStaff ? "e.g., EC001" : "e.g., STU001, LEC001, HOD001"}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
              </div>

              {isStaff && (
                <div className="flex flex-col gap-2">
                  <Label htmlFor="faculty">Faculty</Label>
                  <Input
                    id="faculty"
                    type="text"
                    placeholder="e.g., Science, Arts, Commerce"
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter your faculty (case insensitive)
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="remember" 
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
                <label
                  htmlFor="remember"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Remember my ID
                </label>
              </div>

              <Button type="submit" className="w-full mt-2 bg-gradient-to-r from-green-600 to-yellow-500 hover:from-green-700 hover:to-yellow-600" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>

              <div className="text-center text-sm text-muted-foreground mt-2">
                New user?{" "}
                <Link href="/register" className="text-green-600 hover:text-green-700 font-medium">
                  Student Registration
                </Link>
                {" | "}
                <Link href="/register/staff" className="text-green-600 hover:text-green-700 font-medium">
                  Staff Registration
                </Link>
              </div>
            </form>

            <div className="mt-6 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-3">Demo Accounts:</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-green-50 border border-green-200 rounded">
                  <p className="font-medium text-green-900">HOD</p>
                  <p className="text-green-700">HOD001</p>
                </div>
                <div className="p-2 bg-blue-50 border border-blue-200 rounded">
                  <p className="font-medium text-blue-900">Lecturer</p>
                  <p className="text-blue-700">LEC001, LEC002</p>
                </div>
                <div className="p-2 bg-yellow-50 border border-yellow-200 rounded">
                  <p className="font-medium text-yellow-900">Student</p>
                  <p className="text-yellow-700">STU001, STU002</p>
                </div>
                <div className="p-2 bg-purple-50 border border-purple-200 rounded">
                  <p className="font-medium text-purple-900">Librarian</p>
                  <p className="text-purple-700">LIB001</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Password: password123 for all accounts
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
