import type { Metadata } from "next"
import CartContent from "@/components/cart-content"

export const metadata: Metadata = {
  title: "Shopping Cart | ESKAJEBE",
  description: "Review your cart and proceed to checkout",
}

export default function CartPage() {
  return <CartContent />
}
