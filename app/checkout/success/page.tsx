import type { Metadata } from "next"
import CheckoutSuccessContent from "@/components/checkout-success-content"

export const metadata: Metadata = {
  title: "Order Confirmed | ESKAJEBE",
  description: "Your order has been placed successfully",
}

export default function CheckoutSuccessPage() {
  return <CheckoutSuccessContent />
}
