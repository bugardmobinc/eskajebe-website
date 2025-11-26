export interface Product {
  id: string
  name: string
  slug: string
  price: number
  originalPrice?: number
  description: string
  images: string[]
  category: string
  sizes: string[]
  colors: string[]
  material: string
  stock: number
  rating: number
  reviews: number
  isNew?: boolean
  isBestSeller?: boolean
}

export const products: Product[] = [
  {
    id: "1",
    name: "S Oversized",
    slug: "essential-oversized-tee",
    price: 125000,
    originalPrice: 249000,
    description:
      "Kaos oversized dengan bahan cotton combed 24s yang super nyaman. Perfect untuk daily wear dengan potongan yang trendy dan modern.",
    images: ["/black-oversized-t-shirt-streetwear.jpg", "/black-oversized-t-shirt-back-view.jpg", "/black-oversized-t-shirt-detail.jpg"],
    category: "T-Shirt",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Grey"],
    material: "Cotton Combed 24s",
    stock: 150,
    rating: 4.8,
    reviews: 324,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "2",
    name: "ESKAJEBE Official",
    slug: "urban-graphic-tee",
    price: 100000,
    description: "Kaos dengan desain grafis urban yang edgy. Bahan cotton combed 24s dengan print berkualitas tinggi.",
    images: ["/white-graphic-t-shirt-urban-streetwear.jpg", "/white-graphic-t-shirt-back.jpg", "/white-graphic-t-shirt-detail-print.jpg"],
    category: "T-Shirt",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black"],
    material: "Cotton Combed 24s",
    stock: 89,
    rating: 4.6,
    reviews: 156,
    isBestSeller: true,
  },
  {
    id: "3",
    name: "Rain City District",
    slug: "minimalist-logo-tee",
    price: 100000,
    description: "Kaos dengan logo minimalis ESKAJEBE. Clean design untuk tampilan yang sophisticated.",
    images: ["/minimalist-logo-t-shirt-black-simple.jpg", "/minimalist-logo-t-shirt-detail.jpg", "/minimalist-logo-t-shirt-model.jpg"],
    category: "T-Shirt",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Navy"],
    material: "Cotton Combed 24s",
    stock: 200,
    rating: 4.9,
    reviews: 412,
    isNew: true,
  },
  {
    id: "4",
    name: "Retro Wave Hoodie ",
    slug: "retro-wave-hoodie",
    price: 139000,
    originalPrice: 429000,
    description: "Hoodie dengan desain retro wave yang iconic. Bahan fleece premium yang hangat dan nyaman.",
    images: ["/black-hoodie-retro-streetwear.jpg", "/black-hoodie-back-view.png", "/black-hoodie-detail.png"],
    category: "Hoodie",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Grey", "Navy"],
    material: "Premium Fleece",
    stock: 75,
    rating: 4.7,
    reviews: 89,
    isBestSeller: true,
  },
  {
    id: "5",
    name: "Street Cap Classic",
    slug: "street-cap-classic",
    price: 129000,
    description: "Topi dengan desain klasik streetwear. Adjustable strap untuk kenyamanan maksimal.",
    images: ["/black-streetwear-cap-hat.jpg", "/black-cap-side-view.jpg", "/black-cap-back-strap.jpg"],
    category: "Accessories",
    sizes: ["One Size"],
    colors: ["Black", "White"],
    material: "Cotton Twill",
    stock: 120,
    rating: 4.5,
    reviews: 67,
  },
  {
    id: "6",
    name: "Chain Necklace Set",
    slug: "chain-necklace-set",
    price: 189000,
    description: "Set kalung rantai dengan 2 layer berbeda. Stainless steel anti karat.",
    images: ["/silver-chain-necklace-streetwear.jpg", "/chain-necklace-detail.jpg", "/chain-necklace-layered.jpg"],
    category: "Accessories",
    sizes: ["One Size"],
    colors: ["Silver", "Gold"],
    material: "Stainless Steel",
    stock: 60,
    rating: 4.4,
    reviews: 45,
    isNew: true,
  },
  {
    id: "7",
    name: "Cargo Pants Eskajebe",
    slug: "cargo-pants-essential",
    price: 389000,
    description: "Cargo pants dengan multiple pockets. Bahan twill premium yang durable dan stylish.",
    images: ["/black-cargo-pants-streetwear.png", "/placeholder.svg?height=600&width=600", "/cargo-pants-full-body.jpg"],
    category: "Pants",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Khaki", "Grey"],
    material: "Premium Twill",
    stock: 95,
    rating: 4.8,
    reviews: 178,
    isBestSeller: true,
  },
  {
    id: "8",
    name: "Tote Bag SKJB",
    slug: "crossbody-bag-urban",
    price: 115000,
    description: "Tas selempang dengan desain urban. Compact tapi muat banyak barang.",
    images: [
      "/tote-bag-skjb1.jpg?height=600&width=600",
      "/tote-bag-skjb2.jpg?height=600&width=600",
      "/tote-bag-skjb3.jpg?height=600&width=600",
    ],
    category: "Accessories",
    sizes: ["One Size"],
    colors: ["Black"],
    material: "Nylon Premium",
    stock: 45,
    rating: 4.6,
    reviews: 92,
    isNew: true,
  },
]

export const categories = [
  { name: "All", slug: "all", count: products.length },
  { name: "T-Shirt", slug: "t-shirt", count: products.filter((p) => p.category === "T-Shirt").length },
  { name: "Hoodie", slug: "hoodie", count: products.filter((p) => p.category === "Hoodie").length },
  { name: "Pants", slug: "pants", count: products.filter((p) => p.category === "Pants").length },
  { name: "Accessories", slug: "accessories", count: products.filter((p) => p.category === "Accessories").length },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products
  return products.filter((p) => p.category.toLowerCase() === category.toLowerCase())
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}
