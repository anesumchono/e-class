// Example: How to update your pages to use the Laravel API
// This shows how to convert from mock data to real API calls

// BEFORE (using mock data):
import { mockUsers } from '@/lib/mock-data'

export default function UsersPage() {
  const users = mockUsers
  
  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}

// AFTER (using API):
'use client'

import { useEffect, useState } from 'react'
import { usersAPI } from '@/lib/api'
import type { User } from '@/lib/types'

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        const response = await usersAPI.getAll()
        setUsers(response.data)
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch users')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}

// ============================================
// Example: Login Page
// ============================================

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { authAPI } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function LoginPage() {
  const router = useRouter()
  const [ecNumber, setEcNumber] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await authAPI.login(ecNumber, password)
      
      // Store token and user data
      localStorage.setItem('auth_token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
      
      // Redirect based on role
      const role = response.data.user.role
      router.push(`/dashboard/${role}`)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <Input
        type="text"
        placeholder="EC Number"
        value={ecNumber}
        onChange={(e) => setEcNumber(e.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <p className="text-red-500">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  )
}

// ============================================
// Example: Create Assignment
// ============================================

'use client'

import { useState } from 'react'
import { assignmentsAPI } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export default function CreateAssignment({ classId }: { classId: string }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    totalMarks: 100,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await assignmentsAPI.create({
        class_id: classId,
        title: formData.title,
        description: formData.description,
        due_date: formData.dueDate,
        total_marks: formData.totalMarks,
      })

      alert('Assignment created successfully!')
      // Reset form or redirect
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to create assignment')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        placeholder="Assignment Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />
      <Textarea
        placeholder="Description"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        required
      />
      <Input
        type="datetime-local"
        value={formData.dueDate}
        onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
        required
      />
      <Input
        type="number"
        placeholder="Total Marks"
        value={formData.totalMarks}
        onChange={(e) => setFormData({ ...formData, totalMarks: Number(e.target.value) })}
        required
      />
      <Button type="submit">Create Assignment</Button>
    </form>
  )
}

// ============================================
// Example: Custom Hook for Data Fetching
// ============================================

import { useEffect, useState } from 'react'

export function useAPI<T>(apiCall: () => Promise<any>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await apiCall()
        setData(response.data)
      } catch (err: any) {
        setError(err.response?.data?.message || 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return { data, loading, error }
}

// Usage:
// const { data: users, loading, error } = useAPI<User[]>(usersAPI.getAll)
