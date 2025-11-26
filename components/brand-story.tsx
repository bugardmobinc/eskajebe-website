"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

export function BrandStory() {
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
    <section ref={sectionRef} className="py-24 bg-foreground text-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image Grid */}
          <div
            className={cn(
              "relative transition-all duration-1000",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-3/4 rounded-2xl overflow-hidden bg-background/10">
                  <Image
                    src="/silver-chain-necklace-streetwear.jpg?height=400&width=300"
                    alt="ESKAJEBE Studio"
                    width={300}
                    height={400}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden bg-background/10">
                  <Image
                    src="/black-oversized-t-shirt-streetwear.jpg?height=300&width=300"
                    alt="ESKAJEBE Collection"
                    width={300}
                    height={300}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl overflow-hidden bg-background/10">
                  <Image
                    src="/tote-bag-skjb2.jpg?height=300&width=300"
                    alt="Premium Material"
                    width={300}
                    height={300}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="aspect-3/4 rounded-2xl overflow-hidden bg-background/10 relative group cursor-pointer">
                  <Image
                    src="/topi.jpg?height=400&width=300"
                    alt="ESKAJEBE Campaign"
                    width={300}
                    height={400}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="p-4 rounded-full bg-white/20 backdrop-blur-sm">
                      <Play className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={cn(
              "space-y-8 transition-all duration-1000 delay-300",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            <div>
              <p className="text-background/60 text-sm tracking-wider uppercase mb-4">Our Story</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Redefining
                <br />
                <span className="text-background/60">Gen Z Fashion</span>
              </h2>
            </div>

            <p className="text-background/70 leading-relaxed text-lg">
              ESKAJEBE lahir dari keinginan untuk menciptakan fashion yang berbicara kepada generasi muda. Kami percaya
              bahwa pakaian adalah bentuk ekspresi diri, dan setiap orang berhak untuk tampil dengan percaya diri.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <p className="text-4xl font-bold">100%</p>
                <p className="text-background/60 text-sm">Cotton Combed 24s</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold">S-XXL</p>
                <p className="text-background/60 text-sm">Size Range</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold">Local</p>
                <p className="text-background/60 text-sm">Made in Indonesia</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold">Premium</p>
                <p className="text-background/60 text-sm">Quality Materials</p>
              </div>
            </div>

            <Button size="lg" variant="secondary" className="group" asChild>
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
