"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingBag, Truck, RotateCcw, Shield, Star, Minus, Plus, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { type Product, formatPrice, products } from "@/lib/products"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { cn } from "@/lib/utils"

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)

  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size")
      return
    }
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      quantity,
      originalPrice: undefined,
      slug: undefined,
      selectedColor: undefined,
      selectedSize: undefined
    })
  }

  const handleToggleWishlist = () => {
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

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-foreground transition-colors">
          Shop
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-muted">
            <Image
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {product.originalPrice && (
              <span className="absolute top-6 left-6 px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-full">
                {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
              </span>
            )}
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  "relative w-20 h-20 rounded-xl overflow-hidden shrink-0 transition-all",
                  selectedImage === index ? "ring-2 ring-foreground ring-offset-2" : "opacity-60 hover:opacity-100",
                )}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} view ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{product.name}</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={handleToggleWishlist}>
                <Heart className={cn("h-5 w-5", isInWishlist(product.id) && "fill-current text-red-500")} />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-5 w-5",
                    i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted",
                  )}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <p className="text-3xl font-bold">{formatPrice(product.price)}</p>
            {product.originalPrice && (
              <p className="text-xl text-muted-foreground line-through">{formatPrice(product.originalPrice)}</p>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Color Selection */}
          <div>
            <p className="font-medium mb-3">
              Color: <span className="text-muted-foreground">{selectedColor}</span>
            </p>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "w-10 h-10 rounded-full border-2 transition-all",
                    selectedColor === color ? "border-foreground scale-110" : "border-transparent",
                    color === "Black" && "bg-black",
                    color === "White" && "bg-white border-border",
                    color === "Grey" && "bg-gray-400",
                    color === "Navy" && "bg-navy-800 bg-[#1e3a5f]",
                    color === "Khaki" && "bg-[#c3b091]",
                    color === "Silver" && "bg-gray-300",
                    color === "Gold" && "bg-[#d4af37]",
                  )}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="font-medium">Size</p>
              <Button variant="link" className="p-0 h-auto text-sm">
                Size Guide
              </Button>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  onClick={() => setSelectedSize(size)}
                  className="min-w-[60px]"
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <p className="font-medium mb-3">Quantity</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <span className="text-sm text-muted-foreground">{product.stock} items available</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
              <ShoppingBag className="h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="flex-1 bg-transparent" asChild>
              <Link href="/checkout">Buy Now</Link>
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
            <div className="text-center">
              <Truck className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Free Shipping</p>
            </div>
            <div className="text-center">
              <RotateCcw className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Easy Returns</p>
            </div>
            <div className="text-center">
              <Shield className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Secure Payment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <Tabs defaultValue="description" className="mt-16">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="mt-6">
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p>{product.description}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat.
            </p>
          </div>
        </TabsContent>
        <TabsContent value="details" className="mt-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">Material</span>
                <span className="font-medium">{product.material}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">Category</span>
                <span className="font-medium">{product.category}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">Available Sizes</span>
                <span className="font-medium">{product.sizes.join(", ")}</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">Available Colors</span>
                <span className="font-medium">{product.colors.join(", ")}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">Stock</span>
                <span className="font-medium">{product.stock} units</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted-foreground">SKU</span>
                <span className="font-medium">ESK-{product.id.padStart(4, "0")}</span>
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-5xl font-bold">{product.rating}</p>
                <div className="flex gap-0.5 justify-center mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-4 w-4",
                        i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted",
                      )}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{product.reviews} reviews</p>
              </div>
            </div>

            {/* Sample Reviews */}
            <div className="space-y-6 pt-6 border-t border-border">
              {[
                {
                  name: "Andi Saputra",
                  rating: 5,
                  comment: "Bahannya super nyaman, cutting-nya pas banget!",
                  date: "2 days ago",
                },
                {
                  name: "Dewi Lestari",
                  rating: 5,
                  comment: "Love the design! Minimalis tapi tetep keren.",
                  date: "1 week ago",
                },
                {
                  name: "Budi Santoso",
                  rating: 4,
                  comment: "Kualitas oke untuk harganya. Recommended!",
                  date: "2 weeks ago",
                },
              ].map((review, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-medium">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{review.name}</p>
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "h-3 w-3",
                                i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted",
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">{review.date}</span>
                  </div>
                  <p className="text-muted-foreground">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <Link key={relProduct.id} href={`/shop/${relProduct.slug}`} className="group">
                <div className="relative aspect-3/4 rounded-2xl overflow-hidden bg-muted mb-4">
                  <Image
                    src={relProduct.images[0] || "/placeholder.svg"}
                    alt={relProduct.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="font-medium group-hover:text-muted-foreground transition-colors">{relProduct.name}</h3>
                <p className="font-bold">{formatPrice(relProduct.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
