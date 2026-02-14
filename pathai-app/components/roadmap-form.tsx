"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface RoadmapFormProps {
  userId: number
  onSuccess: (roadmap: any) => void
}

export default function RoadmapForm({ userId, onSuccess }: RoadmapFormProps) {
  const [formData, setFormData] = useState({
    goal: "",
    duration: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("http://localhost:8080/roadmap/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          goal: formData.goal,
          duration: formData.duration,
        }),
      })

      if (response.ok) {
        const roadmap = await response.json()
        onSuccess(roadmap)
        setFormData({ goal: "", duration: "" })
      } else {
        setError("Failed to generate roadmap. Please try again.")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-border shadow-lg max-w-2xl">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-bold text-foreground">Create Your Learning Roadmap</CardTitle>
        <CardDescription className="text-muted-foreground">
          Tell us what you want to learn and how long you have. Our AI will create a personalized roadmap for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Learning Goal</label>
            <Input
              type="text"
              name="goal"
              placeholder="e.g., Learn Python, Master React, Build Mobile Apps"
              value={formData.goal}
              onChange={handleChange}
              required
              className="bg-input border-border text-foreground placeholder:text-muted-foreground text-base"
            />
            <p className="text-xs text-muted-foreground">What skill or subject do you want to master?</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Duration</label>
            <Input
              type="text"
              name="duration"
              placeholder="e.g., 3 months, 6 weeks, 1 year"
              value={formData.duration}
              onChange={handleChange}
              required
              className="bg-input border-border text-foreground placeholder:text-muted-foreground text-base"
            />
            <p className="text-xs text-muted-foreground">How much time do you have to learn?</p>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-md text-destructive text-sm">
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-base"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.25" />
                  <path
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Generating Your Roadmap...
              </span>
            ) : (
              "Generate Roadmap"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
