"use client"

import Image from "next/image"
import { Star, Quote } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    id: 1,
    name: "Rian Pratama",
    role: "Fashion Enthusiast",
    location: "Jakarta",
    content:
      "Bahannya super nyaman dan cutting-nya pas banget di badan. Recommended banget buat yang suka style minimalis! Sudah beli 5x dan tidak pernah kecewa.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    product: "Essential Oversized Tee",
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    role: "Content Creator",
    location: "Bandung",
    content:
      "Suka banget sama designnya yang simple tapi tetap keren. Cocok buat konten fashion aku! Quality-nya juga juara, setelah dicuci berkali-kali tetap bagus.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    product: "Urban Graphic Tee",
  },
  {
    id: 3,
    name: "Dimas Anggara",
    role: "College Student",
    location: "Surabaya",
    content:
      "Harga affordable dengan kualitas premium. Pasti bakal repeat order lagi! Customer service-nya juga ramah dan fast response.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    product: "Minimalist Logo Tee",
  },
  {
    id: 4,
    name: "Maya Putri",
    role: "Fashion Blogger",
    location: "Yogyakarta",
    content:
      "ESKAJEBE berhasil capture vibe Gen Z banget. Love the aesthetic! Packaging-nya juga bagus, cocok buat dijadiin konten unboxing.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    product: "Retro Wave Hoodie",
  },
  {
    id: 5,
    name: "Ahmad Fadli",
    role: "Graphic Designer",
    location: "Semarang",
    content:
      "Sebagai designer, aku appreciate banget attention to detail dari ESKAJEBE. Dari design, bahan, sampai packaging semua on point!",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    product: "Essential Oversized Tee",
  },
  {
    id: 6,
    name: "Putri Ayu",
    role: "University Student",
    location: "Malang",
    content:
      "Pertama kali beli agak ragu karena online, tapi ternyata kualitasnya sesuai ekspektasi. Bahkan lebih bagus dari yang aku bayangkan!",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    product: "Cargo Pants Essential",
  },
  {
    id: 7,
    name: "Rizky Ramadhan",
    role: "Freelancer",
    location: "Medan",
    content:
      "Pengiriman cepat, packaging rapi, produk sesuai foto. What else could I ask for? Definitely my go-to brand for casual wear.",
    rating: 4,
    avatar: "/placeholder.svg?height=80&width=80",
    product: "Street Cap Classic",
  },
  {
    id: 8,
    name: "Nadia Safitri",
    role: "Marketing Executive",
    location: "Bali",
    content:
      "Beli buat hadiah temen dan dia super happy! Sekarang kita berdua jadi langganan ESKAJEBE. Keep up the good work!",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80",
    product: "Chain Necklace Set",
  },
]

const stats = [
  { value: "2,000+", label: "Happy Customers" },
  { value: "4.9", label: "Average Rating" },
  { value: "98%", label: "Would Recommend" },
  { value: "500+", label: "Five Star Reviews" },
]

export function TestimonialsContent() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 md:py-32 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-background/60 text-sm tracking-wider uppercase mb-4">Testimonials</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            What Our
            <br />
            Customers Say
          </h1>
          <p className="text-background/70 max-w-md mx-auto">
            Ribuan customer sudah merasakan kualitas ESKAJEBE. Ini kata mereka tentang produk kami.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-card border border-border rounded-3xl p-6 space-y-4 hover:shadow-lg transition-shadow"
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
                      className={cn(
                        "h-4 w-4",
                        i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-muted",
                      )}
                    />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground">
                  Product: <span className="font-medium text-foreground">{testimonial.product}</span>
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <Image
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Them?</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Jadilah bagian dari ribuan customer yang puas dengan produk ESKAJEBE.
          </p>
          <a
            href="/shop"
            className="inline-flex items-center justify-center rounded-lg bg-foreground text-background px-8 py-3 font-medium hover:bg-foreground/90 transition-colors"
          >
            Shop Now
          </a>
        </div>
      </section>
    </>
  )
}
