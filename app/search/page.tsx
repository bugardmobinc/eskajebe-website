"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { products, formatPrice } from "@/lib/products"

export default function SearchPage() {
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    if (!query.trim()) return []
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()),
    )
  }, [query])

  const popularSearches = ["Kaos", "Hoodie", "Oversized", "Black", "Accessories"]

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20 min-h-[80vh]">
        <div className="container mx-auto px-4 py-12">
          {/* Search Input */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-12 pr-12 h-14 text-lg rounded-full"
                autoFocus
              />
              {query && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                  onClick={() => setQuery("")}
                >
                  <X className="h-5 w-5" />
                </Button>
              )}
            </div>

            {/* Popular Searches */}
            {!query && (
              <div className="mt-6">
                <p className="text-sm text-muted-foreground mb-3">Popular searches:</p>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((term) => (
                    <Button
                      key={term}
                      variant="outline"
                      size="sm"
                      onClick={() => setQuery(term)}
                      className="rounded-full"
                    >
                      {term}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Results */}
          {query && (
            <div>
              <p className="text-sm text-muted-foreground mb-6">
                {results.length} results for {'"'}
                {query}
                {'"'}
              </p>

              {results.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No products found.</p>
                  <p className="text-sm text-muted-foreground mt-2">Try a different search term.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {results.map((product) => (
                    <Link key={product.id} href={`/shop/${product.slug}`} className="group">
                      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted mb-4">
                        <Image
                          src={product.images[0] || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <h3 className="font-medium group-hover:text-muted-foreground transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                      <p className="font-bold mt-1">{formatPrice(product.price)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
