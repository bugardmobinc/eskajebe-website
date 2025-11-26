import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { BlogContent } from "@/components/blog-content"

export const metadata = {
  title: "Blog | ESKAJEBE",
  description: "Tips fashion, trend terkini, dan inspirasi style dari ESKAJEBE.",
}

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <section className="py-24 md:py-32 bg-foreground text-background">
          <div className="container mx-auto px-4 text-center">
            <p className="text-background/60 text-sm tracking-wider uppercase mb-4">Our Blog</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Style Stories &
              <br />
              Fashion Tips
            </h1>
            <p className="text-background/70 max-w-md mx-auto">
              Temukan inspirasi fashion, tips styling, dan cerita menarik dari dunia ESKAJEBE.
            </p>
          </div>
        </section>

        <Suspense fallback={<div className="py-12 text-center">Loading...</div>}>
          <BlogContent />
        </Suspense>
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
