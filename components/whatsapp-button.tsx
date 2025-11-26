"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const phoneNumber = "6285781012298"
  const message = "Halo ESKAJEBE! Saya tertarik dengan produk kalian."

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <Button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 rounded-full h-14 w-14 shadow-lg bg-[#25D366] hover:bg-[#20BA5C] text-white"
      size="icon"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="sr-only">Chat WhatsApp</span>
    </Button>
  )
}
