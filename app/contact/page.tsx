import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ContactContent } from "@/components/contact-content"

export const metadata = {
  title: "Contact Us | ESKAJEBE",
  description: "Get in touch with ESKAJEBE. We would love to hear from you!",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <ContactContent />
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
