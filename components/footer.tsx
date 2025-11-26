import Link from "next/link"
import { Instagram, Twitter, Youtube, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tighter">ESKAJEBE</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Brand fashion anak muda yang menyediakan baju gaul ukuran S sampai XXL dengan bahan cotton combed 24s.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="hover:bg-background/10" asChild>
                <a href="https://instagram.com/bugardmobinc" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-background/10" asChild>
                <a href="https://twitter.com/eskajebe" target="_blank" rel="noopener noreferrer">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-background/10" asChild>
                <a href="https://youtube.com/eskajebe" target="_blank" rel="noopener noreferrer">
                  <Youtube className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-background/10" asChild>
                <a href="https://wa.me/6285781012298" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h4 className="font-semibold">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="text-background/70 hover:text-background text-sm transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=t-shirt"
                  className="text-background/70 hover:text-background text-sm transition-colors"
                >
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=hoodie"
                  className="text-background/70 hover:text-background text-sm transition-colors"
                >
                  Hoodies
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=pants"
                  className="text-background/70 hover:text-background text-sm transition-colors"
                >
                  Pants
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=accessories"
                  className="text-background/70 hover:text-background text-sm transition-colors"
                >
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-background/70 hover:text-background text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-background/70 hover:text-background text-sm transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/70 hover:text-background text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-background/70 hover:text-background text-sm transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="text-background/70 hover:text-background text-sm transition-colors"
                >
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold">Stay Updated</h4>
            <p className="text-background/70 text-sm">Subscribe untuk dapat info produk terbaru dan promo eksklusif.</p>
            <form className="flex gap-2">
              <Input
                type="email"
                placeholder="Email kamu"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
              />
              <Button type="submit" variant="secondary" className="shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">&copy; {new Date().getFullYear()} ESKAJEBE. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-background/60 hover:text-background text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-background/60 hover:text-background text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
