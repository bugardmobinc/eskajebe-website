"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Users, Award, Leaf, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

const stats = [
  { value: "2K+", label: "Happy Customers" },
  { value: "50+", label: "Products" },
  { value: "15+", label: "Cities Reached" },
  { value: "4.9", label: "Average Rating" },
]

const values = [
  {
    icon: Users,
    title: "Community First",
    description: "Kami membangun brand ini bersama komunitas Gen Z Indonesia. Setiap desain terinspirasi dari kalian.",
  },
  {
    icon: Award,
    title: "Quality Matters",
    description: "Hanya menggunakan bahan terbaik cotton combed 24s untuk kenyamanan maksimal.",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    description: "Berkomitmen untuk praktik fashion yang lebih ramah lingkungan dan berkelanjutan.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Setiap produk dibuat dengan penuh perhatian dan dedikasi terhadap detail.",
  },
]

const team = [
  { name: "Bugard Mobin Cestar", role: "Founder & CEO", image: "/bugard.jpg?height=400&width=400" },
  { name: "Ryo Fadlan", role: "Creative Director", image: "/adol.jpg?height=400&width=400" },
  { name: "Agung Maulana", role: "Head of Operations", image: "/agung.jpg?height=400&width=400" },
  { name: "Dimas Ardian", role: "Marketing Lead", image: "/botul.jpg?height=400&width=400" },
]

export function AboutContent() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-muted/50 via-background to-background" />

        <div className="container mx-auto px-4 relative z-10">
          <div
            className={cn(
              "max-w-3xl mx-auto text-center transition-all duration-1000",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            )}
          >
            <p className="text-sm text-muted-foreground mb-4 tracking-wider uppercase">Our Story</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Redefining Fashion
              <br />
              <span className="text-muted-foreground">For Gen Z</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              ESKAJEBE lahir dari keinginan untuk menciptakan fashion yang berbicara kepada generasi muda Indonesia.
              Kami percaya bahwa pakaian adalah bentuk ekspresi diri yang paling powerful.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  "text-center transition-all duration-700",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-4/5 rounded-3xl overflow-hidden bg-muted">
                <Image src="/black-oversized-t-shirt-streetwear.jpg?height=600&width=480" alt="ESKAJEBE Story" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-border rounded-3xl" />
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Journey</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Dimulai dari tahun 2023, ESKAJEBE hadir sebagai jawaban atas kebutuhan fashion anak muda Indonesia
                  yang ingin tampil beda namun tetap nyaman. Kami memulai perjalanan ini dari garasi kecil di Bandung
                  dengan modal nekat dan semangat yang besar.
                </p>
                <p>
                  Nama ESKAJEBE sendiri terinspirasi dari inisial pendiri kami dan filosofi {'"'}Express Yourself{'"'}.
                  Kami percaya setiap orang punya cara unik untuk mengekspresikan diri, dan fashion adalah salah satu
                  media paling powerful untuk melakukannya.
                </p>
                <p>
                  Dengan fokus pada kualitas bahan cotton combed 24s dan desain yang relevan dengan selera Gen Z, kami
                  berhasil membangun komunitas yang solid dan terus berkembang. Setiap produk yang kami buat adalah
                  hasil kolaborasi dengan komunitas kami.
                </p>
              </div>
              <Button className="group" asChild>
                <Link href="/shop">
                  Explore Our Collection
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-background/60 text-sm tracking-wider uppercase mb-4">What We Stand For</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Values</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={value.title} className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-background/10">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">{value.title}</h3>
                <p className="text-background/70 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-muted-foreground text-sm tracking-wider uppercase mb-4">The Humans Behind</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Meet Our Team</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative aspect-square rounded-3xl overflow-hidden bg-muted mb-4">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Ready to Join Us?</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Jadilah bagian dari komunitas ESKAJEBE dan ekspresikan style kamu dengan produk berkualitas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/shop">Shop Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
