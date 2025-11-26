import type { Metadata } from "next"
import CheckoutContent from "@/components/checkout-content"

export const metadata: Metadata = {
  title: "Checkout | ESKAJEBE",
  description: "Complete your order",
}

export default function CheckoutPage() {
  return <CheckoutContent />
}
