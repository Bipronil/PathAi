"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import LandingPage from "@/components/landing-page"
import RegisterPage from "@/components/register-page"
import LoginPage from "@/components/login-page"
import Dashboard from "@/components/dashboard"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("landing")
  const [user, setUser] = useState(null)
  const router = useRouter()

  // Load user data from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      setCurrentPage("dashboard")
    }
  }, [])

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
  }

  const handleRegisterSuccess = () => {
    setCurrentPage("login")
  }

  const handleLoginSuccess = (userData: any) => {
    setUser(userData)
    localStorage.setItem("user", JSON.stringify(userData))
    setCurrentPage("dashboard")
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("user")
    setCurrentPage("landing")
  }

  return (
    <main className="min-h-screen bg-background">
      {currentPage === "landing" && <LandingPage onNavigate={handleNavigate} />}
      {currentPage === "register" && <RegisterPage onSuccess={handleRegisterSuccess} onNavigate={handleNavigate} />}
      {currentPage === "login" && <LoginPage onSuccess={handleLoginSuccess} onNavigate={handleNavigate} />}
      {currentPage === "dashboard" && user && <Dashboard user={user} onLogout={handleLogout} />}
    </main>
  )
}
