"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function TestAPIPage() {
  const [result, setResult] = useState<string>("")
  const [loading, setLoading] = useState(false)

  const testAPI = async () => {
    setLoading(true)
    setResult("Testing...")
    
    try {
      const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          identifier: "HOD001",
          password: "password123"
        })
      })

      const data = await response.json()
      
      if (response.ok) {
        setResult(`✅ SUCCESS!\nUser: ${data.user.name}\nRole: ${data.user.role}\nToken: ${data.token.substring(0, 30)}...`)
      } else {
        setResult(`❌ API Error: ${JSON.stringify(data, null, 2)}`)
      }
    } catch (error: any) {
      setResult(`❌ Network Error: ${error.message}\n\nThis might be a CORS issue or the backend isn't running.`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-4">
        <h1 className="text-2xl font-bold">API Connection Test</h1>
        
        <div className="space-y-2">
          <p>Backend URL: <code className="bg-muted px-2 py-1 rounded">http://localhost:8000</code></p>
          <p>Testing login with: HOD001 / password123</p>
        </div>

        <Button onClick={testAPI} disabled={loading}>
          {loading ? "Testing..." : "Test API Connection"}
        </Button>

        {result && (
          <pre className="bg-muted p-4 rounded whitespace-pre-wrap text-sm">
            {result}
          </pre>
        )}

        <div className="text-sm text-muted-foreground space-y-1">
          <p><strong>If you see CORS error:</strong></p>
          <ul className="list-disc list-inside space-y-1">
            <li>Make sure Laravel backend is running on port 8000</li>
            <li>Check config/cors.php has 'http://localhost:3000' in allowed_origins</li>
            <li>Restart Laravel server</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
