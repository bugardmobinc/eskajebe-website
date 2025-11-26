"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Heart, ShoppingBag, X, ArrowRight, ChevronRight, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"

export default function WishlistContent() {
  const { items, removeItem } = useWishlist()
  const { addItem } = useCart()
  const [mounted, setMounted] = useState(false)
  const [view, setView] = useState<"grid" | "list">("grid")

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAddToCart = (item: (typeof items)[0]) => {
    addItem({
      ...item,
      selectedSize: item.sizes[0],
      selectedColor: item.colors[0],
      quantity: 1,
      size: ""
    })
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-24">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto text-center"
          >
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-4">Your wishlist is empty</h1>
            <p className="text-muted-foreground mb-8">Save items you love by clicking the heart icon on products.</p>
            <Button asChild size="lg">
              <Link href="/shop">
                Explore Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-24">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">Wishlist</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold">My Wishlist</h1>
            <p className="text-muted-foreground mt-1">{items.length} items saved</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 border border-border rounded-lg p-1">
              <button
                onClick={() => setView("grid")}
                className={`p-2 rounded-md transition-colors ${view === "grid" ? "bg-foreground text-background" : "hover:bg-muted"}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-2 rounded-md transition-colors ${view === "list" ? "bg-foreground text-background" : "hover:bg-muted"}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            {/* Remove Clear All button since clearWishlist does not exist */}
          </div>
        </div>

        {/* Wishlist Items */}
        {view === "grid" ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-card border border-border rounded-xl overflow-hidden"
              >
                <Link href={`/shop/${item.slug}`} className="block">
                  <div className="relative aspect-square bg-muted">
                    <Image
                      src={item.image[0] || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.originalPrice && (
                      <span className="absolute top-3 left-3 bg-foreground text-background text-xs font-medium px-2 py-1 rounded-full">
                        Sale
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        removeItem(item.id)
                      }}
                      className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </Link>

                <div className="p-4">
                  <Link href={`/shop/${item.slug}`}>
                    <h3 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">{item.name}</h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="font-bold">Rp {item.price.toLocaleString("id-ID")}</span>
                    {item.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        Rp {item.originalPrice.toLocaleString("id-ID")}
                      </span>
                    )}
                  </div>
                  <Button className="w-full mt-4" size="sm" onClick={() => handleAddToCart(item)}>
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-card border border-border rounded-xl p-4 flex gap-4"
              >
                <Link href={`/shop/${item.slug}`} className="shrink-0">
                  <div className="relative w-28 h-28 bg-muted rounded-lg overflow-hidden">
                    <Image src={item.image[0] || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/shop/${item.slug}`}>
                        <h3 className="font-semibold hover:text-primary transition-colors">{item.name}</h3>
                      </Link>
                      <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-bold">Rp {item.price.toLocaleString("id-ID")}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            Rp {item.originalPrice.toLocaleString("id-ID")}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4 mt-4">
                    <p className="text-sm text-muted-foreground">Available: {item.sizes.join(", ")}</p>
                  </div>
                </div>

                <div className="flex items-end">
                  <Button onClick={() => handleAddToCart(item)}>
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
