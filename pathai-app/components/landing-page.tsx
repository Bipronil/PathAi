"use client"

import { Button } from "@/components/ui/button"

interface LandingPageProps {
  onNavigate: (page: string) => void
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
            Welcome to <span className="text-primary">PathAI</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance">Personalized Learning Roadmaps Powered by AI</p>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Create custom learning paths tailored to your goals. Our AI-powered system generates personalized roadmaps
            to help you master any skill in your desired timeframe.
          </p>
          <div className="grid grid-cols-3 gap-4 py-6">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">100%</div>
              <p className="text-sm text-muted-foreground">Personalized</p>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">AI-Powered</div>
              <p className="text-sm text-muted-foreground">Smart Paths</p>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">Fast</div>
              <p className="text-sm text-muted-foreground">Get Started</p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button
            size="lg"
            onClick={() => onNavigate("register")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            Get Started
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => onNavigate("login")}
            className="border-2 border-primary text-primary hover:bg-primary/5"
          >
            Sign In
          </Button>
        </div>
      </div>
    </div>
  )
}
