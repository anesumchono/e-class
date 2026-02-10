"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"
import type { User, UserRole } from "./types"
import { authAPI } from "./api"

interface AuthContextType {
  user: User | null
  login: (identifier: string, password: string, rememberMe?: boolean, faculty?: string) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
  getSavedIdentifier: () => string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  // Check for existing session on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    const userStr = localStorage.getItem('user')
    const savedIdentifier = localStorage.getItem('saved_identifier')
    
    if (token && userStr) {
      try {
        setUser(JSON.parse(userStr))
      } catch (err) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user')
      }
    }
  }, [])

  const login = useCallback(async (identifier: string, password: string, rememberMe: boolean = false, faculty?: string): Promise<boolean> => {
    try {
      const response = await authAPI.login(identifier, password, faculty)
      const { user: userData, token } = response.data
      
      // Store token and user data
      localStorage.setItem('auth_token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      
      // Save identifier if remember me is checked
      if (rememberMe) {
        localStorage.setItem('saved_identifier', identifier)
      } else {
        localStorage.removeItem('saved_identifier')
      }
      
      setUser(userData)
      return true
    } catch (err) {
      console.error('Login error:', err)
      return false
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await authAPI.logout()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
      setUser(null)
    }
  }, [])

  const getSavedIdentifier = useCallback(() => {
    return localStorage.getItem('saved_identifier')
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, getSavedIdentifier }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export function getRoleDashboardPath(role: UserRole): string {
  switch (role) {
    case "hod":
      return "/dashboard/hod"
    case "lecturer":
      return "/dashboard/lecturer"
    case "student":
      return "/dashboard/student"
    case "librarian":
      return "/dashboard/librarian"
    default:
      return "/login"
  }
}
