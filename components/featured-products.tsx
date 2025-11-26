"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Heart, ShoppingBag, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { products, formatPrice } from "@/lib/products"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"
import { cn } from "@/lib/utils"
import { useEffect, useState, useRef } from "react"

export function FeaturedProducts() {
  const featuredProducts = products.filter((p) => p.isBestSeller || p.isNew).slice(0, 4)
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
          className={`flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div>
            <p className="text-sm text-muted-foreground mb-2 tracking-wider uppercase">Featured</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Best Sellers</h2>
          </div>
          <Button variant="ghost" className="group" asChild>
            <Link href="/shop">
              View All Products
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface ProductCardProps {
  product: (typeof products)[0]
  index: number
  isVisible: boolean
}

function ProductCard({ product, index, isVisible }: ProductCardProps) {
  const { toggleItem, isInWishlist } = useWishlist()
  const { addItem } = useCart()
  const [isHovered, setIsHovered] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: product.sizes[0],
      quantity: 1,
      originalPrice: undefined,
      slug: undefined,
      selectedColor: undefined,
      selectedSize: undefined
    })
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      category: undefined,
      slug: undefined,
      originalPrice: undefined,
      sizes: undefined,
      colors: undefined
    })
  }

  return (
    <Link
      href={`/shop/${product.slug}`}
      className={cn(
        "group block transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-3/4 rounded-2xl overflow-hidden bg-muted mb-4">
        <Image
          src={product.images[0] || "/placeholder.svg"}
          alt={product.name}
          fill
          className={cn("object-cover transition-transform duration-500", isHovered && "scale-110")}
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-foreground text-background text-xs font-medium rounded-full">New</span>
          )}
          {product.originalPrice && (
            <span className="px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-full">Sale</span>
          )}
        </div>

        {/* Actions */}
        <div
          className={cn(
            "absolute top-4 right-4 flex flex-col gap-2 transition-all duration-300",
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4",
          )}
        >
          <Button size="icon" variant="secondary" className="h-10 w-10 rounded-full" onClick={handleToggleWishlist}>
            <Heart className={cn("h-4 w-4", isInWishlist(product.id) && "fill-current text-red-500")} />
          </Button>
          <Button size="icon" variant="secondary" className="h-10 w-10 rounded-full" onClick={handleAddToCart}>
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>

        {/* Quick View */}
        <div
          className={cn(
            "absolute inset-x-4 bottom-4 transition-all duration-300",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          )}
        >
          <Button className="w-full" variant="secondary">
            Quick View
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-3 w-3",
                i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted",
              )}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
        </div>
        <h3 className="font-medium group-hover:text-muted-foreground transition-colors">{product.name}</h3>
        <div className="flex items-center gap-2">
          <p className="font-bold">{formatPrice(product.price)}</p>
          {product.originalPrice && (
            <p className="text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice)}</p>
          )}
        </div>
      </div>
    </Link>
  )
}
