"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { authAPI } from "@/lib/api"
import { useAuth, getRoleDashboardPath } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, AlertCircle, CheckCircle } from "lucide-react"

export default function StaffRegisterPage() {
  const [formData, setFormData] = useState({
    id_number: "",
    ec_number: "",
    faculty: "",
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "lecturer",
    department: "",
    subject: "",
  })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [imageError, setImageError] = useState(false)
  const router = useRouter()
  const { login } = useAuth()

  // Faculty and department structure
  const facultyDepartments: Record<string, string[]> = {
    "Secondary": ["Sciences"],
    "Primary": ["Sciences", "Languages", "Humanities"],
    "ECD": ["ECD"],
  }

  // Secondary subjects (same as student registration)
  const secondarySubjects = [
    "Agriculture", "Biology", "Chemistry", "Computer Science",
    "English", "Geography", "History", "Mathematics",
    "Physics", "Religious Studies"
  ]

  const availableDepartments = formData.faculty ? (facultyDepartments[formData.faculty] || []) : []

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    // Reset department and subject when faculty changes
    if (name === 'faculty') {
      setFormData({ ...formData, faculty: value, department: "", subject: "" })
    } else if (name === 'department') {
      setFormData({ ...formData, department: value, subject: "" })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setIsLoading(true)

    // Validate passwords match
    if (formData.password !== formData.password_confirmation) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    // Validate password length
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters")
      setIsLoading(false)
      return
    }

    try {
      const response = await authAPI.register({
        ...formData,
      })

      setSuccess("Registration successful! Logging you in...")
      
      // Auto-login with the registered credentials
      // Librarians don't need faculty for login
      const loginSuccess = formData.role === 'librarian' 
        ? await login(formData.ec_number, formData.password, false)
        : await login(formData.ec_number, formData.password, false, formData.faculty)
      
      if (loginSuccess) {
        // Get user data and redirect to dashboard
        const userStr = localStorage.getItem('user')
        if (userStr) {
          const user = JSON.parse(userStr)
          router.push(getRoleDashboardPath(user.role))
        }
      } else {
        // If auto-login fails, redirect to login page
        setTimeout(() => {
          router.push('/')
        }, 2000)
      }
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Registration failed. Please try again."
      setError(errorMsg)
      console.error('Registration error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-8">
      {/* Green and Gold Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-green-500 to-yellow-500" />
      
      {/* College Image */}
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
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl p-4">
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
              <p className="text-sm text-gray-600">Staff Registration</p>
            </div>
          </div>
        </div>

        <Card className="shadow-2xl backdrop-blur-sm bg-white/95">
          <CardHeader>
            <CardTitle>Register as Staff Member</CardTitle>
            <CardDescription>
              Complete your registration to access the E-Classroom platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                  <CheckCircle className="w-4 h-4" />
                  {success}
                </div>
              )}

              <div className="flex flex-col gap-2">
                <Label htmlFor="role">Role *</Label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  required
                >
                  <option value="lecturer">Lecturer</option>
                  <option value="hod">Head of Department (HOD)</option>
                  <option value="librarian">Librarian</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="id_number">National ID Number *</Label>
                  <Input
                    id="id_number"
                    name="id_number"
                    type="text"
                    placeholder="e.g., 63-123456A63"
                    value={formData.id_number}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="ec_number">EC Number *</Label>
                  <Input
                    id="ec_number"
                    name="ec_number"
                    type="text"
                    placeholder="e.g., EC001, LIB001"
                    value={formData.ec_number}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Only show Faculty and Department for Lecturer and HOD */}
              {formData.role !== 'librarian' && (
                <>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="faculty">Faculty *</Label>
                    <select
                      id="faculty"
                      name="faculty"
                      value={formData.faculty}
                      onChange={handleChange}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      required={formData.role !== 'librarian'}
                    >
                      <option value="">Select Faculty</option>
                      <option value="Secondary">Secondary</option>
                      <option value="Primary">Primary</option>
                      <option value="ECD">ECD</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="department">
                      Department {formData.role === 'hod' ? '*' : '(Optional)'}
                    </Label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50"
                      required={formData.role === 'hod'}
                      disabled={!formData.faculty}
                    >
                      <option value="">
                        {formData.faculty ? 'Select Department' : 'Select Faculty first'}
                      </option>
                      {availableDepartments.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                    {formData.faculty === 'ECD' && (
                      <p className="text-xs text-muted-foreground">ECD has one department</p>
                    )}
                    {formData.faculty === 'Secondary' && (
                      <p className="text-xs text-muted-foreground">Secondary has one HOD for Sciences</p>
                    )}
                    {formData.faculty === 'Primary' && (
                      <p className="text-xs text-muted-foreground">Primary has 3 HODs: Sciences, Languages, Humanities</p>
                    )}
                  </div>

                  {/* Subject dropdown - only for Secondary faculty */}
                  {formData.faculty === 'Secondary' && (
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        required={formData.faculty === 'Secondary'}
                      >
                        <option value="">Select your subject</option>
                        {secondarySubjects.map(subject => (
                          <option key={subject} value={subject}>{subject}</option>
                        ))}
                      </select>
                      <p className="text-xs text-muted-foreground">
                        This links you to students registered in the same subject
                      </p>
                    </div>
                  )}
                </>
              )}

              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g., Dr. John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="e.g., john.doe@college.edu"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="password">Password *</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Min. 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="password_confirmation">Confirm Password *</Label>
                  <Input
                    id="password_confirmation"
                    name="password_confirmation"
                    type="password"
                    placeholder="Re-enter password"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full mt-2 bg-gradient-to-r from-green-600 to-yellow-500 hover:from-green-700 hover:to-yellow-600" 
                disabled={isLoading}
              >
                {isLoading ? "Registering..." : "Register"}
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/" className="text-green-600 hover:text-green-700 font-medium">
                  Login here
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
