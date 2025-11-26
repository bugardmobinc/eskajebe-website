"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

const categories = [
  {
    name: "T-Shirts",
    description: "Essential streetwear basics",
    image: "/white-graphic-t-shirt-urban-streetwear.jpg?height=500&width=400",
    href: "/shop?category=t-shirt",
    count: 12,
  },
  {
    name: "Hoodies",
    description: "Premium comfort wear",
    image: "/black-hoodie-retro-streetwear.jpg?height=500&width=400",
    href: "/shop?category=hoodie",
    count: 8,
  },
  {
    name: "Pants",
    description: "Urban street style",
    image: "/black-cargo-pants-streetwear.png?height=500&width=400",
    href: "/shop?category=pants",
    count: 6,
  },
  {
    name: "Accessories",
    description: "Complete your look",
    image: "/black-streetwear-cap-hat.jpg?height=500&width=400",
    href: "/shop?category=accessories",
    count: 15,
  },
]

export function CategoriesSection() {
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
    <section ref={sectionRef} className="py-24">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <p className="text-sm text-muted-foreground mb-2 tracking-wider uppercase">Categories</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Shop by Category</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              href={category.href}
              className={cn(
                "group relative aspect-4/5 rounded-3xl overflow-hidden transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Image
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
                    <p className="text-white/70 text-sm">{category.description}</p>
                    <p className="text-white/50 text-sm mt-2">{category.count} Products</p>
                  </div>
                  <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="h-5 w-5 text-white group-hover:text-black transition-colors" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
