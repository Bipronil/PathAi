"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import RoadmapForm from "./roadmap-form"
import RoadmapList from "./roadmap-list"

interface User {
  userId?: number
  id?: number  // Backend might be using 'id' instead of 'userId'
  name: string
  // add other user properties as needed
}

interface DashboardProps {
  user: User
  onLogout: () => void
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [roadmaps, setRoadmaps] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("generate")

  useEffect(() => {
    fetchRoadmaps()
  }, [])

  const fetchRoadmaps = async () => {
    try {
      // Debug log to see what user data we have
      console.log('Current user:', user)
      
      // Check for both possible ID field names
      const userId = user?.userId || user?.id
      
      if (!userId) {
        console.error('User ID is undefined or missing. User object:', user)
        setLoading(false)
        return
      }

      const response = await fetch(`http://localhost:8080/roadmap/user/${userId}`)
      if (response.ok) {
        const data = await response.json()
        setRoadmaps(data)
      } else {
        // Log the actual error response
        const errorText = await response.text()
        console.error(`Failed to fetch roadmaps: ${response.status}`, errorText)
      }
    } catch (err) {
      console.error("Failed to fetch roadmaps:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleRoadmapGenerated = (newRoadmap: any) => {
    setRoadmaps([newRoadmap, ...roadmaps])
    setActiveTab("previous")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-foreground">PathAI</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">
              Welcome, <span className="font-semibold text-foreground">{user.name}</span>
            </span>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-border text-foreground hover:bg-muted bg-transparent"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab("generate")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === "generate"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Generate Roadmap
          </button>
          <button
            onClick={() => setActiveTab("previous")}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              activeTab === "previous"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Previous Roadmaps ({roadmaps.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === "generate" && <RoadmapForm userId={user.userId || user.id || 0} onSuccess={handleRoadmapGenerated} />}

        {activeTab === "previous" && <RoadmapList roadmaps={roadmaps} loading={loading} />}
      </main>
    </div>
  )
}
