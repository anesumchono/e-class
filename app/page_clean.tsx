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
import { GraduationCap, AlertCircle, Users, BookOpen, Library } from "lucide-react"

export default function LoginPage() {
  const [studentId, setStudentId] = useState("")
  const [studentPassword, setStudentPassword] = useState("")
  const [studentRememberMe, setStudentRememberMe] = useState(false)
  const [studentError, setStudentError] = useState<string | React.ReactNode>("")
  const [studentLoading, setStudentLoading] = useState(false)

  const [staffEc, setStaffEc] = useState("")
  const [staffPassword, setStaffPassword] = useState("")
  const [faculty, setFaculty] = useState("")
  const [staffRememberMe, setStaffRememberMe] = useState(false)
  const [staffError, setStaffError] = useState<string | React.ReactNode>("")
  const [staffLoading, setStaffLoading] = useState(false)

  const [librarianEc, setLibrarianEc] = useState("")
  const [librarianPassword, setLibrarianPassword] = useState("")
  const [librarianRememberMe, setLibrarianRememberMe] = useState(false)
  const [librarianError, setLibrarianError] = useState<string | React.ReactNode>("")
  const [librarianLoading, setLibrarianLoading] = useState(false)

  const [imageError, setImageError] = useState(false)
  const { login, getSavedIdentifier } = useAuth()
  const router = useRouter()

  React.useEffect(() => {
    const savedId = getSavedIdentifier()
    if (savedId) {
      if (savedId.match(/^STU\d+$/i)) {
        setStudentId(savedId)
        setStudentRememberMe(true)
      } else if (savedId.match(/^LIB\d+$/i)) {
        setLibrarianEc(savedId)
        setLibrarianRememberMe(true)
      } else {
        setStaffEc(savedId)
        setStaffRememberMe(true)
      }
    }
  }, [getSavedIdentifier])

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStudentError("")
    setStudentLoading(true)

    try {
      const success = await login(studentId, studentPassword, studentRememberMe)
      if (success) {
        const userStr = localStorage.getItem('user')
        if (userStr) {
          const user = JSON.parse(userStr)
          router.push(getRoleDashboardPath(user.role))
        }
      } else {
        setStudentError("Invalid credentials")
      }
    } catch (err: any) {
      console.error('Login error:', err)
      
      if (err.response?.status === 404 && err.response?.data?.error_type === 'student_not_found') {
        setStudentError(
          <span>
            Student not found. Please{" "}
            <a href="/register" className="underline font-semibold hover:text-blue-700">
              register here
            </a>
          </span>
        )
      } else if (err.response?.status === 403 && err.response?.data?.error_type === 'registration_incomplete') {
        setStudentError(
          <span>
            Registration incomplete. Please{" "}
            <a href="/register" className="underline font-semibold hover:text-blue-700">
              complete your registration
            </a>
          </span>
        )
      } else {
        setStudentError(err.response?.data?.message || "An error occurred. Please try again.")
      }
    } finally {
      setStudentLoading(false)
    }
  }

  const handleStaffSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStaffError("")
    setStaffLoading(true)

    try {
      const success = await login(staffEc, staffPassword, staffRememberMe, faculty)
      if (success) {
        const userStr = localStorage.getItem('user')
        if (userStr) {
          const user = JSON.parse(userStr)
          router.push(getRoleDashboardPath(user.role))
        }
      } else {
        setStaffError("Invalid credentials")
      }
    } catch (err: any) {
      console.error('Login error:', err)
      
      if (err.response?.status === 404 && err.response?.data?.error_type === 'staff_not_found') {
        setStaffError(
          <span>
            Staff member not found. Please check your EC number and faculty, or{" "}
            <a href="/register/staff" className="underline font-semibold hover:text-green-700">
              register here
            </a>
          </span>
        )
      } else if (err.response?.status === 422 && err.response?.data?.error_type === 'faculty_required') {
        setStaffError("Faculty is required for staff login")
      } else {
        setStaffError(err.response?.data?.message || "An error occurred. Please try again.")
      }
    } finally {
      setStaffLoading(false)
    }
  }

  const handleLibrarianSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLibrarianError("")
    setLibrarianLoading(true)

    try {
      // Librarians don't need faculty - pass undefined
      const success = await login(librarianEc, librarianPassword, librarianRememberMe, undefined)
      if (success) {
        const userStr = localStorage.getItem('user')
        if (userStr) {
          const user = JSON.parse(userStr)
          router.push(getRoleDashboardPath(user.role))
        }
      } else {
        setLibrarianError("Invalid credentials")
      }
    } catch (err: any) {
      console.error('Login error:', err)
      
      if (err.response?.status === 404) {
        setLibrarianError(
          <span>
            Librarian not found. Please check your EC number or{" "}
            <a href="/register/librarian" className="underline font-semibold hover:text-purple-700">
              register here
            </a>
          </span>
        )
      } else {
        setLibrarianError(err.response?.data?.message || "An error occurred. Please try again.")
      }
    } finally {
      setLibrarianLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-green-500 to-yellow-500" />
      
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
      
      <div className="absolute inset-0 bg-black/20" />
      
      <div className="relative z-10 w-full max-w-7xl p-4">
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center gap-3 mb-2 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-2xl">
            <div className="w-14 h-14 relative flex-shrink-0">
              <Image
                src="/mtc-logo.png"
                alt="Masvingo Teachers College"
                width={56}
                height={56}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Masvingo Teachers College</h1>
              <p className="text-sm text-gray-600">E-Classroom Platform</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="shadow-2xl backdrop-blur-sm bg-white/95 border-2 border-blue-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg text-blue-900">Student Login</CardTitle>
                  <CardDescription className="text-xs text-blue-700">Access your classes</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <form onSubmit={handleStudentSubmit} className="flex flex-col gap-3">
                {studentError && (
                  <div className="flex items-center gap-2 p-2 bg-destructive/10 text-destructive rounded-lg text-xs">
                    <AlertCircle className="w-3 h-3" />
                    <span className="text-xs">{studentError}</span>
                  </div>
                )}
                
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="studentId" className="text-sm">Student ID</Label>
                  <Input
                    id="studentId"
                    type="text"
                    placeholder="e.g., STU001"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    required
                    className="border-blue-200 focus:border-blue-500 h-9"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="studentPassword" className="text-sm">Password</Label>
                  <Input
                    id="studentPassword"
                    type="password"
                    placeholder="Enter password"
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    required
                    className="border-blue-200 focus:border-blue-500 h-9"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="studentRemember" 
                    checked={studentRememberMe}
                    onCheckedChange={(checked) => setStudentRememberMe(checked as boolean)}
                  />
                  <label htmlFor="studentRemember" className="text-xs font-medium">
                    Remember my ID
                  </label>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 h-9" 
                  disabled={studentLoading}
                >
                  {studentLoading ? "Signing in..." : "Sign In"}
                </Button>

                <div className="text-center text-xs text-muted-foreground mt-1">
                  New student?{" "}
                  <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium">
                    Register here
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="shadow-2xl backdrop-blur-sm bg-white/95 border-2 border-green-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 border-b border-green-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg text-green-900">Staff Login</CardTitle>
                  <CardDescription className="text-xs text-green-700">For lecturers, HODs</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <form onSubmit={handleStaffSubmit} className="flex flex-col gap-3">
                {staffError && (
                  <div className="flex items-center gap-2 p-2 bg-destructive/10 text-destructive rounded-lg text-xs">
                    <AlertCircle className="w-3 h-3" />
                    <span className="text-xs">{staffError}</span>
                  </div>
                )}
                
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="staffEc" className="text-sm">EC Number</Label>
                  <Input
                    id="staffEc"
                    type="text"
                    placeholder="e.g., HOD001, LEC001"
                    value={staffEc}
                    onChange={(e) => setStaffEc(e.target.value)}
                    required
                    className="border-green-200 focus:border-green-500 h-9"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="faculty" className="text-sm">Faculty</Label>
                  <Input
                    id="faculty"
                    type="text"
                    placeholder="e.g., Science, Arts"
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                    required
                    className="border-green-200 focus:border-green-500 h-9"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="staffPassword" className="text-sm">Password</Label>
                  <Input
                    id="staffPassword"
                    type="password"
                    placeholder="Enter password"
                    value={staffPassword}
                    onChange={(e) => setStaffPassword(e.target.value)}
                    required
                    className="border-green-200 focus:border-green-500 h-9"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="staffRemember" 
                    checked={staffRememberMe}
                    onCheckedChange={(checked) => setStaffRememberMe(checked as boolean)}
                  />
                  <label htmlFor="staffRemember" className="text-xs font-medium">
                    Remember my ID
                  </label>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-green-600 hover:bg-green-700 h-9" 
                  disabled={staffLoading}
                >
                  {staffLoading ? "Signing in..." : "Sign In"}
                </Button>

                <div className="text-center text-xs text-muted-foreground mt-1">
                  New staff?{" "}
                  <Link href="/register/staff" className="text-green-600 hover:text-green-700 font-medium">
                    Register here
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="shadow-2xl backdrop-blur-sm bg-white/95 border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100 border-b border-purple-200 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Library className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg text-purple-900">Librarian Login</CardTitle>
                  <CardDescription className="text-xs text-purple-700">Manage library</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <form onSubmit={handleLibrarianSubmit} className="flex flex-col gap-3">
                {librarianError && (
                  <div className="flex items-center gap-2 p-2 bg-destructive/10 text-destructive rounded-lg text-xs">
                    <AlertCircle className="w-3 h-3" />
                    <span className="text-xs">{librarianError}</span>
                  </div>
                )}
                
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="librarianEc" className="text-sm">EC Number</Label>
                  <Input
                    id="librarianEc"
                    type="text"
                    placeholder="e.g., LIB001"
                    value={librarianEc}
                    onChange={(e) => setLibrarianEc(e.target.value)}
                    required
                    className="border-purple-200 focus:border-purple-500 h-9"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="librarianPassword" className="text-sm">Password</Label>
                  <Input
                    id="librarianPassword"
                    type="password"
                    placeholder="Enter password"
                    value={librarianPassword}
                    onChange={(e) => setLibrarianPassword(e.target.value)}
                    required
                    className="border-purple-200 focus:border-purple-500 h-9"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="librarianRemember" 
                    checked={librarianRememberMe}
                    onCheckedChange={(checked) => setLibrarianRememberMe(checked as boolean)}
                  />
                  <label htmlFor="librarianRemember" className="text-xs font-medium">
                    Remember my ID
                  </label>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-purple-600 hover:bg-purple-700 h-9" 
                  disabled={librarianLoading}
                >
                  {librarianLoading ? "Signing in..." : "Sign In"}
                </Button>

                <div className="text-center text-xs text-muted-foreground mt-1">
                  New librarian?{" "}
                  <Link href="/register/librarian" className="text-purple-600 hover:text-purple-700 font-medium">
                    Register here
                  </Link>
                </div>

                <div className="p-2 bg-purple-50 border border-purple-200 rounded text-xs text-purple-700">
                  ℹ️ No faculty required
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
