"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

export function CTASection() {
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
          className={cn(
            "relative rounded-3xl overflow-hidden bg-foreground text-background p-12 md:p-20 transition-all duration-1000",
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95",
          )}
        >
          {/* Background Pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
              Ready to
              <br />
              <span className="text-background/60">Upgrade Your Style?</span>
            </h2>

            <p className="text-background/70 text-lg">
              Join thousands of Gen Z who have found their style with ESKAJEBE. Get exclusive offers and be the first to
              know about new drops.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50 h-12"
              />
              <Button type="submit" variant="secondary" size="lg" className="group shrink-0">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
              <Button variant="link" className="text-background/70 hover:text-background" asChild>
                <Link href="/shop">Browse Collection</Link>
              </Button>
              <div className="h-4 w-px bg-background/20 hidden sm:block" />
              <Button variant="link" className="text-background/70 hover:text-background" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
