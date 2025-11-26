import type { Metadata } from "next"
import WishlistContent from "@/components/wishlist-content"

export const metadata: Metadata = {
  title: "Wishlist | ESKAJEBE",
  description: "Your saved items and favorites",
}

export default function WishlistPage() {
  return <WishlistContent />
}
