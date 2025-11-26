"use client"

import { createContext, useContext, useState, type ReactNode, useEffect } from "react"

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  phone?: string
  address?: string
  city?: string
  province?: string
  postalCode?: string
  joinedAt: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo user data
const DEMO_USER: User = {
  id: "1",
  name: "Demo User",
  email: "demo@eskajebe.com",
  avatar: "/placeholder.svg?height=100&width=100",
  phone: "+62 812 3456 7890",
  address: "Jl. Fashion No. 123",
  city: "Bandung",
  province: "Jawa Barat",
  postalCode: "40123",
  joinedAt: "2024-01-01",
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for saved session
    const savedUser = typeof window !== "undefined" ? localStorage.getItem("eskajebe_user") : null
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // For demo, accept any email/password
    const loggedUser = { ...DEMO_USER, email }
    setUser(loggedUser)
    localStorage.setItem("eskajebe_user", JSON.stringify(loggedUser))
    setIsLoading(false)
    return true
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newUser: User = {
      ...DEMO_USER,
      id: Date.now().toString(),
      name,
      email,
      joinedAt: new Date().toISOString().split("T")[0],
    }
    setUser(newUser)
    localStorage.setItem("eskajebe_user", JSON.stringify(newUser))
    setIsLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("eskajebe_user")
  }

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data }
      setUser(updatedUser)
      localStorage.setItem("eskajebe_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}
