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
  // Student login state
  const [studentId, setStudentId] = useState("")
  const [studentPassword, setStudentPassword] = useState("")
  const [studentRememberMe, setStudentRememberMe] = useState(false)
  const [studentError, setStudentError] = useState<string | React.ReactNode>("")
  const [studentLoading, setStudentLoading] = useState(false)

  // Staff login state
  const [staffEc, setStaffEc] = useState("")
  const [staffPassword, setStaffPassword] = useState("")
  const [faculty, setFaculty] = useState("")
  const [staffRememberMe, setStaffRememberMe] = useState(false)
  const [staffError, setStaffError] = useState<string | React.ReactNode>("")
  const [staffLoading, setStaffLoading] = useState(false)

  const [imageError, setImageError] = useState(false)
  const { login, getSavedIdentifier } = useAuth()
  const router = useRouter()

  // Load saved identifier on mount
  React.useEffect(() => {
    const savedId = getSavedIdentifier()
    if (savedId) {
      if (savedId.match(/^STU\d+$/i)) {
        setStudentId(savedId)
        setStudentRememberMe(true)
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

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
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
