import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AboutContent } from "@/components/about-content"

export const metadata = {
  title: "About Us | ESKAJEBE",
  description:
    "Learn about ESKAJEBE - Gen Z fashion brand yang menyediakan baju gaul dengan bahan premium cotton combed 24s.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <AboutContent />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
