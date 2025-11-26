"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronRight, MessageCircle, Package, Shield, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/lib/cart-context"

export default function CheckoutContent() {
  const { items, clearCart } = useCart()
  const [mounted, setMounted] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const isFormValid = () => {
    return formData.fullName && formData.phone && formData.email && formData.address
  }

  const generateWhatsAppMessage = () => {
    let message = `*ORDER BARU ESKAJEBE*\n\n`
    message += `*Data Pemesan:*\n`
    message += `Nama: ${formData.fullName}\n`
    message += `No. HP: ${formData.phone}\n`
    message += `Email: ${formData.email}\n`
    message += `Alamat: ${formData.address}\n`
    if (formData.notes) {
      message += `Catatan: ${formData.notes}\n`
    }
    message += `\n*Detail Pesanan:*\n`
    message += `─────────────────\n`

    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`
      message += `   Size: ${item.selectedSize}\n`
      message += `   Warna: ${item.selectedColor}\n`
      message += `   Qty: ${item.quantity}\n`
      message += `   Harga: Rp ${(item.price * item.quantity).toLocaleString("id-ID")}\n`
      message += `\n`
    })

    message += `─────────────────\n`
    message += `*TOTAL: Rp ${total.toLocaleString("id-ID")}*\n\n`
    message += `Terima kasih sudah order di ESKAJEBE!`

    return encodeURIComponent(message)
  }

  const handleCheckoutWhatsApp = () => {
    setIsProcessing(true)

    // GANTI NOMOR INI DENGAN NOMOR WHATSAPP ADMIN ANDA
    const adminPhoneNumber = "6285781012298" // Format: 62xxx (tanpa + atau 0 di depan)
    const message = generateWhatsAppMessage()
    const whatsappUrl = `https://wa.me/${adminPhoneNumber}?text=${message}`

    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank")

    setIsProcessing(false)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-24">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Keranjang kamu kosong</h1>
          <p className="text-muted-foreground mb-8">Tambahkan produk untuk melanjutkan checkout.</p>
          <Button asChild>
            <Link href="/shop">Lanjut Belanja</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-24">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/cart" className="hover:text-foreground transition-colors">
            Cart
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">Checkout</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Form Section */}
          <div className="flex-1">
            <div className="bg-card border border-border rounded-xl p-6">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                {/* WhatsApp Notice */}
                <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl p-4 flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-200">Order via WhatsApp</p>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Lengkapi data di bawah, lalu klik tombol untuk melanjutkan order via WhatsApp.
                    </p>
                  </div>
                </div>

                <h2 className="text-xl font-bold">Data Pemesan</h2>

                <div>
                  <Label htmlFor="fullName">Nama Lengkap *</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    placeholder="Masukkan nama lengkap"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Nomor HP / WhatsApp *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="08xx xxxx xxxx"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@contoh.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="address">Alamat Lengkap *</Label>
                  <Textarea
                    id="address"
                    name="address"
                    placeholder="Jl. Nama Jalan No. XX, RT/RW, Kelurahan, Kecamatan, Kota, Kode Pos"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="mt-1"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Catatan Pesanan (Opsional)</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Catatan tambahan untuk pesanan Anda"
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="mt-1"
                    rows={2}
                  />
                </div>

                <div className="bg-muted rounded-xl p-4 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Data Aman</p>
                    <p className="text-sm text-muted-foreground">Data kamu hanya digunakan untuk proses pengiriman.</p>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  onClick={handleCheckoutWhatsApp}
                  disabled={!isFormValid() || isProcessing}
                  size="lg"
                  className="w-full gap-2 bg-green-600 hover:bg-green-700"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-5 h-5" />
                      Lanjutkan ke WhatsApp
                    </>
                  )}
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-96">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <h2 className="text-lg font-bold mb-4">Ringkasan Pesanan</h2>

              <div className="space-y-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-3">
                    <div className="relative w-16 h-16 bg-muted rounded-lg overflow-hidden shrink-0">
                      <Image src={item.image[0] || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-foreground text-background text-xs rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.selectedSize} / {item.selectedColor}
                      </p>
                      <p className="text-sm font-semibold mt-1">
                        Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>Rp {total.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Ongkir</span>
                  <span className="text-muted-foreground">Dihitung via WhatsApp</span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between items-center">
                <span className="font-bold">Total</span>
                <span className="text-xl font-bold">Rp {total.toLocaleString("id-ID")}</span>
              </div>

              <div className="mt-4 p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2 text-sm">
                  <Package className="w-4 h-4" />
                  <span>Ongkir akan dikonfirmasi admin via WhatsApp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
