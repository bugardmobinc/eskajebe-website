import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ShopContent } from "@/components/shop-content"

export const metadata = {
  title: "Shop | ESKAJEBE",
  description: "Browse our collection of Gen Z fashion - T-shirts, hoodies, pants, and accessories.",
}

export default function ShopPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Hero Banner */}
        <section className="bg-foreground text-background py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <p className="text-background/60 text-sm tracking-wider uppercase mb-4">Collection</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Shop All</h1>
            <p className="text-background/70 max-w-md mx-auto">
              Temukan koleksi fashion Gen Z terlengkap dengan bahan premium cotton combed 24s
            </p>
          </div>
        </section>

        <Suspense fallback={<div className="py-12 text-center">Loading...</div>}>
          <ShopContent />
        </Suspense>
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
