"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, MessageCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqCategories = [
  {
    name: "Orders & Shipping",
    faqs: [
      {
        question: "Berapa lama waktu pengiriman?",
        answer:
          "Pengiriman biasanya memakan waktu 2-5 hari kerja untuk area Pulau Jawa dan 5-10 hari kerja untuk luar Pulau Jawa. Waktu pengiriman dapat bervariasi tergantung lokasi dan ketersediaan kurir.",
      },
      {
        question: "Ekspedisi apa saja yang tersedia?",
        answer:
          "Kami bekerja sama dengan berbagai ekspedisi seperti JNE, J&T, SiCepat, AnterAja, dan Ninja Express. Kamu bisa memilih ekspedisi sesuai preferensi saat checkout.",
      },
      {
        question: "Bagaimana cara melacak pesanan saya?",
        answer:
          "Setelah pesanan dikirim, kamu akan menerima email/WhatsApp dengan nomor resi. Kamu bisa melacak pesanan melalui website ekspedisi atau melalui dashboard akun ESKAJEBE kamu.",
      },
      {
        question: "Apakah ada gratis ongkir?",
        answer:
          "Ya! Kami menyediakan gratis ongkir untuk pembelian di atas Rp 300.000 ke seluruh Indonesia. Promo ini berlaku untuk semua ekspedisi reguler.",
      },
    ],
  },
  {
    name: "Products",
    faqs: [
      {
        question: "Bahan apa yang digunakan ESKAJEBE?",
        answer:
          "Semua kaos ESKAJEBE menggunakan bahan cotton combed 24s yang lembut, adem, dan nyaman dipakai sehari-hari. Untuk hoodie, kami menggunakan bahan fleece premium.",
      },
      {
        question: "Bagaimana cara merawat produk ESKAJEBE?",
        answer:
          "Cuci dengan air dingin, jangan gunakan pemutih, jangan dicuci dengan mesin pada suhu tinggi, setrika dengan suhu rendah, dan jangan di-dry clean. Tips: Balik kaos saat mencuci untuk menjaga print tetap awet.",
      },
      {
        question: "Ukuran apa saja yang tersedia?",
        answer:
          "Kami menyediakan ukuran S, M, L, XL, dan XXL. Setiap produk memiliki size chart yang detail di halaman produk. Jika ragu, silakan hubungi customer service kami untuk rekomendasi size.",
      },
      {
        question: "Apakah warna produk sama dengan di foto?",
        answer:
          "Kami berusaha menampilkan warna seakurat mungkin. Namun, warna bisa sedikit berbeda tergantung pengaturan layar device kamu. Untuk memastikan, kamu bisa menghubungi kami untuk foto produk asli.",
      },
    ],
  },
  {
    name: "Returns & Exchanges",
    faqs: [
      {
        question: "Bagaimana kebijakan pengembalian?",
        answer:
          "Kami menerima pengembalian dalam 7 hari setelah barang diterima dengan syarat: produk belum dicuci/dipakai, tag masih terpasang, dan dalam kondisi seperti saat diterima. Biaya return ditanggung pembeli kecuali untuk produk cacat.",
      },
      {
        question: "Bagaimana jika produk cacat atau salah kirim?",
        answer:
          "Jika kamu menerima produk cacat atau salah kirim, segera hubungi kami dalam 24 jam dengan menyertakan foto bukti. Kami akan mengirim produk pengganti tanpa biaya tambahan.",
      },
      {
        question: "Bagaimana cara tukar size?",
        answer:
          "Untuk tukar size, hubungi customer service kami dengan menyertakan nomor order. Kirim kembali produk dalam kondisi baru (belum dicuci/dipakai), dan kami akan mengirim size yang kamu inginkan.",
      },
      {
        question: "Berapa lama proses refund?",
        answer:
          "Proses refund akan dilakukan dalam 3-7 hari kerja setelah produk diterima dan dicek kondisinya. Refund akan dikembalikan ke metode pembayaran yang sama.",
      },
    ],
  },
  {
    name: "Payment",
    faqs: [
      {
        question: "Metode pembayaran apa saja yang tersedia?",
        answer:
          "Kami menerima berbagai metode pembayaran: Transfer Bank (BCA, Mandiri, BNI, BRI), E-Wallet (GoPay, OVO, DANA, ShopeePay), Virtual Account, dan COD untuk area tertentu.",
      },
      {
        question: "Apakah bisa bayar COD?",
        answer:
          "Ya, kami menyediakan opsi COD (Cash on Delivery) untuk beberapa area. Opsi COD akan muncul saat checkout jika tersedia di lokasi kamu.",
      },
      {
        question: "Apakah ada cicilan?",
        answer:
          "Untuk saat ini kami belum menyediakan opsi cicilan. Namun, kamu bisa menggunakan fitur PayLater dari e-wallet yang tersedia.",
      },
    ],
  },
  {
    name: "Account",
    faqs: [
      {
        question: "Bagaimana cara membuat akun?",
        answer:
          'Klik tombol "Login" di navbar, lalu pilih "Register". Isi form dengan email dan password, lalu verifikasi email kamu. Selesai! Kamu sudah bisa berbelanja dan menikmati berbagai keuntungan member.',
      },
      {
        question: "Apa keuntungan punya akun?",
        answer:
          "Dengan memiliki akun, kamu bisa: melacak pesanan dengan mudah, menyimpan wishlist, checkout lebih cepat, mendapat notifikasi promo eksklusif, dan mengumpulkan poin untuk diskon.",
      },
      {
        question: "Bagaimana jika lupa password?",
        answer:
          'Klik "Forgot Password" di halaman login, masukkan email kamu, dan kami akan mengirim link untuk reset password. Link berlaku selama 24 jam.',
      },
    ],
  },
]

export function FAQContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredFaqs = faqCategories
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter(
      (category) => (selectedCategory === "all" || category.name === selectedCategory) && category.faqs.length > 0,
    )

  return (
    <>
      {/* Hero */}
      <section className="py-24 md:py-32 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-background/60 text-sm tracking-wider uppercase mb-4">Help Center</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Frequently Asked
            <br />
            Questions
          </h1>
          <p className="text-background/70 max-w-md mx-auto mb-8">
            Temukan jawaban untuk pertanyaan yang sering ditanyakan. Tidak menemukan jawabanmu? Hubungi kami langsung.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-background/50" />
            <Input
              type="search"
              placeholder="Search FAQ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 bg-background/10 border-background/20 text-background placeholder:text-background/50 rounded-full"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Categories Sidebar */}
            <div className="lg:col-span-1">
              <h3 className="font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === "all" ? "bg-foreground text-background" : "hover:bg-muted"
                  }`}
                >
                  All Categories
                </button>
                {faqCategories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.name ? "bg-foreground text-background" : "hover:bg-muted"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="lg:col-span-3 space-y-8">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">
                    No results found for {'"'}
                    {searchQuery}
                    {'"'}
                  </p>
                  <Button variant="link" onClick={() => setSearchQuery("")}>
                    Clear search
                  </Button>
                </div>
              ) : (
                filteredFaqs.map((category) => (
                  <div key={category.name}>
                    <h2 className="text-xl font-bold mb-4">{category.name}</h2>
                    <Accordion type="single" collapsible className="space-y-2">
                      {category.faqs.map((faq, index) => (
                        <AccordionItem
                          key={index}
                          value={`${category.name}-${index}`}
                          className="border rounded-2xl px-6"
                        >
                          <AccordionTrigger className="text-left hover:no-underline py-4">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground pb-4">{faq.answer}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Still Need Help */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Tidak menemukan jawaban yang kamu cari? Tim customer service kami siap membantu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent" asChild>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Chat WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
