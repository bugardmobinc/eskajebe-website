"use client"

import { Star, Quote } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    id: 1,
    name: "Rian Pratama",
    role: "Fashion Enthusiast",
    content:
      "Bahannya super nyaman dan cutting-nya pas banget di badan. Recommended banget buat yang suka style minimalis!",
    rating: 5,
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    role: "Content Creator",
    content: "Suka banget sama designnya yang simple tapi tetap keren. Cocok buat konten fashion aku!",
    rating: 5,
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 3,
    name: "Dimas Anggara",
    role: "College Student",
    content: "Harga affordable dengan kualitas premium. Pasti bakal repeat order lagi!",
    rating: 5,
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 4,
    name: "Maya Putri",
    role: "Fashion Blogger",
    content: "ESKAJEBE berhasil capture vibe Gen Z banget. Love the aesthetic!",
    rating: 5,
    avatar: "/placeholder.svg?height=60&width=60",
  },
]

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div
          className={cn(
            "text-center mb-12 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <p className="text-sm text-muted-foreground mb-2 tracking-wider uppercase">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">What They Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={cn(
                "bg-card rounded-3xl p-6 space-y-4 transition-all duration-700 hover:shadow-lg",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Quote className="h-8 w-8 text-muted-foreground/30" />

              <p className="text-muted-foreground leading-relaxed">
                {'"'}
                {testimonial.content}
                {'"'}
              </p>

              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn("h-4 w-4", i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-muted")}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
