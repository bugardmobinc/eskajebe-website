"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Search, SlidersHorizontal, Grid, LayoutGrid, Heart, ShoppingBag, Star, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { products, categories, formatPrice } from "@/lib/products"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"
import { cn } from "@/lib/utils"

export function ShopContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category") || "all"

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState(categoryParam)
  const [sortBy, setSortBy] = useState("newest")
  const [priceRange, setPriceRange] = useState([0, 500000])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(3)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const { toggleItem, isInWishlist } = useWishlist()
  const { addItem } = useCart()

  const allSizes = ["S", "M", "L", "XL", "XXL", "One Size"]

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Filter by search
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase())
    }

    // Filter by price
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Filter by size
    if (selectedSizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)))
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
    }

    return result
  }, [searchQuery, selectedCategory, sortBy, priceRange, selectedSizes])

  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]))
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setPriceRange([0, 500000])
    setSelectedSizes([])
  }

  const hasActiveFilters =
    searchQuery || selectedCategory !== "all" || priceRange[0] > 0 || priceRange[1] < 500000 || selectedSizes.length > 0

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Category Select */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.slug} value={cat.slug}>
                    {cat.name} ({cat.count})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Top Rated</SelectItem>
              </SelectContent>
            </Select>

            {/* Filter Button (Mobile) */}
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden bg-transparent">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <FilterPanel
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  selectedSizes={selectedSizes}
                  handleSizeToggle={handleSizeToggle}
                  allSizes={allSizes}
                />
              </SheetContent>
            </Sheet>

            {/* Grid Toggle */}
            <div className="hidden md:flex items-center gap-1 border rounded-lg p-1">
              <Button
                variant={gridCols === 2 ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setGridCols(2)}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={gridCols === 3 ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setGridCols(3)}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {selectedCategory !== "all" && (
              <Button variant="secondary" size="sm" className="h-7 gap-1" onClick={() => setSelectedCategory("all")}>
                {selectedCategory}
                <X className="h-3 w-3" />
              </Button>
            )}
            {selectedSizes.map((size) => (
              <Button
                key={size}
                variant="secondary"
                size="sm"
                className="h-7 gap-1"
                onClick={() => handleSizeToggle(size)}
              >
                Size {size}
                <X className="h-3 w-3" />
              </Button>
            ))}
            <Button variant="ghost" size="sm" className="h-7" onClick={clearFilters}>
              Clear all
            </Button>
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden md:block w-64 shrink-0">
            <FilterPanel
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              selectedSizes={selectedSizes}
              handleSizeToggle={handleSizeToggle}
              allSizes={allSizes}
            />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-6">Showing {filteredProducts.length} products</p>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found matching your criteria.</p>
                <Button variant="link" onClick={clearFilters}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <div
                className={cn(
                  "grid gap-6",
                  gridCols === 2 && "grid-cols-1 sm:grid-cols-2",
                  gridCols === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
                  gridCols === 4 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
                )}
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onToggleWishlist={() =>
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
                    onAddToCart={() =>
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
                    isInWishlist={isInWishlist(product.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

interface FilterPanelProps {
  priceRange: number[]
  setPriceRange: (range: number[]) => void
  selectedSizes: string[]
  handleSizeToggle: (size: string) => void
  allSizes: string[]
}

function FilterPanel({ priceRange, setPriceRange, selectedSizes, handleSizeToggle, allSizes }: FilterPanelProps) {
  return (
    <div className="space-y-8">
      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-4">Price Range</h3>
        <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={500000} step={10000} className="mb-4" />
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="font-semibold mb-4">Sizes</h3>
        <div className="grid grid-cols-3 gap-2">
          {allSizes.map((size) => (
            <Button
              key={size}
              variant={selectedSizes.includes(size) ? "default" : "outline"}
              size="sm"
              onClick={() => handleSizeToggle(size)}
              className="w-full"
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="font-semibold mb-4">Availability</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Checkbox id="in-stock" defaultChecked />
            <Label htmlFor="in-stock" className="text-sm">
              In Stock
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="on-sale" />
            <Label htmlFor="on-sale" className="text-sm">
              On Sale
            </Label>
          </div>
        </div>
      </div>
    </div>
  )
}

interface ProductCardProps {
  product: (typeof products)[0]
  onToggleWishlist: () => void
  onAddToCart: () => void
  isInWishlist: boolean
}

function ProductCard({ product, onToggleWishlist, onAddToCart, isInWishlist }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block"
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
          <Button
            size="icon"
            variant="secondary"
            className="h-10 w-10 rounded-full"
            onClick={(e) => {
              e.preventDefault()
              onToggleWishlist()
            }}
          >
            <Heart className={cn("h-4 w-4", isInWishlist && "fill-current text-red-500")} />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-10 w-10 rounded-full"
            onClick={(e) => {
              e.preventDefault()
              onAddToCart()
            }}
          >
            <ShoppingBag className="h-4 w-4" />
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
