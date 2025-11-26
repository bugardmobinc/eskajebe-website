import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FAQContent } from "@/components/faq-content"

export const metadata = {
  title: "FAQ | ESKAJEBE",
  description: "Frequently asked questions about ESKAJEBE products, shipping, and returns.",
}

export default function FAQPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <FAQContent />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
