"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useAuth, getRoleDashboardPath } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { GraduationCap, Eye, EyeOff, AlertCircle } from "lucide-react"

export default function UnifiedLoginPage() {
  const [identifier, setIdentifier] = useState("")
  const [password, setPassword] = useState("")
  const [faculty, setFaculty] = useState("")
  const [userType, setUserType] = useState("student")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [imageError, setImageError] = useState(false)

  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!identifier || !password) {
      setError("Please fill in all required fields")
      return
    }

    if ((userType === "hod" || userType === "lecturer") && !faculty) {
      setError("Faculty is required for staff login")
      return
    }

    setLoading(true)

    try {
      const success = await login(
        identifier,
        password,
        false,
        (userType === "hod" || userType === "lecturer") ? faculty : undefined
      )

      if (success) {
        // Get user from localStorage to determine role
        const userStr = localStorage.getItem('user')
        if (userStr) {
          const user = JSON.parse(userStr)
          const dashboardPath = getRoleDashboardPath(user.role)
          router.push(dashboardPath)
        }
      } else {
        setError("Invalid credentials. Please check your details and try again.")
      }
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const getPlaceholder = () => {
    switch (userType) {
      case "student":
        return "Enter your Student ID"
      case "librarian":
        return "Enter your EC Number"
      case "hod":
      case "lecturer":
        return "Enter your EC Number"
      default:
        return "Enter your ID"
    }
  }

  const getIdentifierLabel = () => {
    switch (userType) {
      case "student":
        return "Student ID"
      case "librarian":
      case "hod":
      case "lecturer":
        return "EC Number"
      default:
        return "ID"
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative p-4 overflow-hidden">
      {/* Background Image - Clear, no blur */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/mtc-gate.PNG)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Lighter overlay for better text readability while keeping image visible */}
      <div className="absolute inset-0 z-0 bg-black/30" />
      
      {/* Fallback gradient background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary via-green-700 to-green-900" style={{ zIndex: -1 }} />
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4 shadow-2xl border-4 border-white">
            {!imageError ? (
              <Image
                src="/mtc-logo.png"
                alt="Masvingo Teachers College"
                width={48}
                height={48}
                onError={() => setImageError(true)}
                className="rounded-full"
              />
            ) : (
              <GraduationCap className="w-10 h-10 text-primary" />
            )}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">
            Masvingo Teachers College
          </h1>
          <p className="text-white/90 drop-shadow">E-Classroom Portal</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl border-0 backdrop-blur-sm bg-white/95">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-sm text-gray-600">Sign in to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* User Type Selector */}
              <div className="space-y-2">
                <Label htmlFor="userType" className="text-sm font-medium text-gray-700">
                  I am a
                </Label>
                <Select value={userType} onValueChange={setUserType}>
                  <SelectTrigger className="w-full h-12 border-gray-300 focus:border-primary focus:ring-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="lecturer">Lecturer</SelectItem>
                    <SelectItem value="hod">Head of Department</SelectItem>
                    <SelectItem value="librarian">Librarian</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Identifier Input */}
              <div className="space-y-2">
                <Label htmlFor="identifier" className="text-sm font-medium text-gray-700">
                  {getIdentifierLabel()}
                </Label>
                <Input
                  id="identifier"
                  type="text"
                  placeholder={getPlaceholder()}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="h-12 border-gray-300 focus:border-primary focus:ring-primary"
                  disabled={loading}
                />
              </div>

              {/* Faculty Input (for HOD and Lecturer only) */}
              {(userType === "hod" || userType === "lecturer") && (
                <div className="space-y-2">
                  <Label htmlFor="faculty" className="text-sm font-medium text-gray-700">
                    Faculty <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="faculty"
                    type="text"
                    placeholder="e.g., Geography, Mathematics"
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                    className="h-12 border-gray-300 focus:border-primary focus:ring-primary"
                    disabled={loading}
                  />
                </div>
              )}

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 pr-12 border-gray-300 focus:border-primary focus:ring-primary"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-medium text-base shadow-lg hover:shadow-xl transition-all"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {/* Register Links */}
            <div className="mt-6 text-center space-y-2">
              <p className="text-sm text-gray-600">Don't have an account?</p>
              <div className="flex flex-col gap-2">
                {userType === "student" && (
                  <Link
                    href="/register"
                    className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    Register as Student →
                  </Link>
                )}
                {(userType === "lecturer" || userType === "hod") && (
                  <Link
                    href="/register/staff"
                    className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    Register as Staff (Lecturer/HOD) →
                  </Link>
                )}
                {userType === "librarian" && (
                  <Link
                    href="/register/librarian"
                    className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    Register as Librarian →
                  </Link>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-white drop-shadow">
          <p className="font-medium">Masvingo Teachers College</p>
          <p className="text-xs mt-1 text-white/80">E-Classroom Management System</p>
        </div>
      </div>
    </div>
  )
}