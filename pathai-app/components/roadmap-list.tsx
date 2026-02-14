"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RoadmapContent } from "./roadmap-content"

interface Roadmap {
  roadmapId: number
  goal: string
  duration: string
  aiResponse: string
}

interface RoadmapListProps {
  roadmaps: Roadmap[]
  loading: boolean
}

export default function RoadmapList({ roadmaps, loading }: RoadmapListProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center space-y-4">
          <svg
            className="w-12 h-12 animate-spin text-primary mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.25" />
            <path
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <p className="text-muted-foreground">Loading your roadmaps...</p>
        </div>
      </div>
    )
  }

  if (roadmaps.length === 0) {
    return (
      <Card className="border-border shadow-lg border-dashed">
        <CardContent className="py-12">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-foreground">No Roadmaps Yet</h3>
            <p className="text-muted-foreground">Create your first learning roadmap to get started!</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-6">
      {roadmaps.map((roadmap, idx) => (
        <Card 
          key={roadmap.roadmapId} 
          className="border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01]"
          style={{
            animationDelay: `${idx * 100}ms`,
            animation: 'fadeInUp 0.5s ease-out forwards',
            opacity: 0,
            transform: 'translateY(20px)'
          }}>
          <CardHeader className="space-y-2">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-xl font-bold text-foreground">{roadmap.goal}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Duration: <span className="font-semibold text-foreground">{roadmap.duration}</span>
                </CardDescription>
              </div>
              <div className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                ID: {roadmap.roadmapId}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg p-4 max-h-[500px] overflow-y-auto">
              <RoadmapContent content={roadmap.aiResponse} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
