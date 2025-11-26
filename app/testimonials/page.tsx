import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { TestimonialsContent } from "@/components/testimonials-content"

export const metadata = {
  title: "Testimonials | ESKAJEBE",
  description: "See what our customers say about ESKAJEBE products.",
}

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <TestimonialsContent />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
