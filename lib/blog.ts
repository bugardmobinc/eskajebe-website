export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string
  author: {
    name: string
    avatar: string
    role: string
  }
  category: string
  tags: string[]
  publishedAt: string
  readTime: string
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "tips-memilih-kaos-yang-nyaman",
    title: "Tips Memilih Kaos yang Nyaman untuk Aktivitas Sehari-hari",
    excerpt: "Panduan lengkap memilih kaos dengan bahan dan ukuran yang tepat untuk kenyamanan maksimal.",
    content: `
## Mengapa Bahan Kaos Itu Penting?

Memilih kaos bukan hanya soal desain yang keren, tapi juga kenyamanan saat dipakai. Bahan kaos yang tepat akan membuat kamu merasa nyaman sepanjang hari, entah sedang bekerja, hangout, atau sekadar santai di rumah.

### Cotton Combed 24s - Pilihan Terbaik

Di ESKAJEBE, kami menggunakan bahan cotton combed 24s untuk semua produk kaos kami. Kenapa cotton combed 24s?

1. **Lembut di kulit** - Serat kapas yang sudah disisir menghasilkan tekstur yang halus
2. **Adem dan breathable** - Cocok untuk iklim tropis Indonesia
3. **Daya serap tinggi** - Menyerap keringat dengan baik
4. **Durability** - Lebih awet dan tidak mudah berbulu

### Cara Memilih Ukuran yang Tepat

Ukuran yang pas adalah kunci kenyamanan. Berikut tips memilih ukuran:

- **Regular fit**: Pilih sesuai ukuran biasa
- **Oversized**: Naik 1-2 size dari ukuran biasa
- **Perhatikan size chart**: Selalu cek ukuran detail di setiap produk

### Perawatan Kaos agar Awet

1. Cuci dengan air dingin
2. Jangan gunakan pemutih
3. Balik kaos saat mencuci (terutama yang ada print)
4. Jangan diperas terlalu kencang
5. Jemur di tempat teduh

Dengan perawatan yang tepat, kaos kesayangan kamu bisa awet bertahun-tahun!
    `,
    coverImage: "/andireview.jpg?height=600&width=1200",
    author: {
      name: "Bugard Mobin Cestar",
      avatar: "/bugard.jpg?height=100&width=100",
      role: "Founder",
    },
    category: "Style Guide",
    tags: ["tips", "kaos", "fashion", "cotton combed"],
    publishedAt: "2024-01-15",
    readTime: "5 min read",
  },
  {
    id: "2",
    slug: "trend-fashion-gen-z-2024",
    title: "Trend Fashion Gen Z 2024: Minimalis tapi Tetap Statement",
    excerpt: "Eksplorasi trend fashion terkini yang sedang digandrungi Gen Z di tahun 2024.",
    content: `
## Fashion Gen Z 2024

Tahun 2024 membawa perubahan signifikan dalam dunia fashion Gen Z. Trend yang berkembang menunjukkan preferensi terhadap gaya yang lebih minimalis namun tetap bold dan statement-making.

### Monochrome is the New Cool

Kombinasi hitam-putih atau grayscale menjadi pilihan favorit. Kenapa?

- **Timeless** - Tidak akan pernah ketinggalan zaman
- **Versatile** - Mudah di-mix and match
- **Clean aesthetic** - Memberikan kesan sophisticated

### Oversized Everything

Silhouette oversized tetap menjadi favorit:

1. **Oversized tees** - Nyaman dan stylish
2. **Baggy pants** - Comeback dari era 90s
3. **Chunky sneakers** - Statement footwear

### Sustainable Fashion

Gen Z semakin peduli dengan sustainability:

- Pilih brand yang eco-friendly
- Quality over quantity
- Invest in timeless pieces

### Tips Mix and Match

- Layer dengan bijak
- Perhatikan proporsi
- Aksesoris sebagai statement piece
- Confidence is the key!

Stay stylish, stay authentic!
    `,
    coverImage: "/andireview.jpg?height=600&width=1200",
    author: {
      name: "Ryo Fadlan",
      avatar: "/adol.jpg?height=100&width=100",
      role: "Creative Director",
    },
    category: "Trend",
    tags: ["trend", "gen z", "2024", "minimalis"],
    publishedAt: "2024-01-10",
    readTime: "4 min read",
  },
  {
    id: "3",
    slug: "cara-styling-oversized-tee",
    title: "5 Cara Styling Oversized Tee untuk Berbagai Occasion",
    excerpt: "Inspirasi outfit dengan oversized tee yang bisa kamu coba untuk berbagai kesempatan.",
    content: `
## Versatility of Oversized Tee

Oversized tee adalah salah satu item paling versatile di lemari pakaian. Dengan satu kaos oversized, kamu bisa tampil berbeda untuk berbagai occasion!

### 1. Casual Hangout

**Combo:** Oversized tee + shorts + sneakers

Perfect untuk jalan-jalan santai atau nongkrong bareng teman. Simple tapi tetap stylish!

### 2. Street Style

**Combo:** Oversized tee + cargo pants + chunky sneakers + bucket hat

Tampil edgy dengan layering dan aksesoris. Cocok untuk street photography atau explore kota.

### 3. Smart Casual

**Combo:** Oversized tee (tucked in) + wide leg trousers + loafers

Yes, oversized tee bisa terlihat smart! Kuncinya adalah tuck in dan pilih bottom yang lebih structured.

### 4. Sporty Vibes

**Combo:** Oversized tee + track pants + running shoes + cap

Nyaman untuk olahraga ringan atau sekadar tampil sporty.

### 5. Layered Look

**Combo:** Oversized tee + denim jacket/flannel + jeans + boots

Perfect untuk weather yang lebih dingin atau AC mall yang terlalu kencang!

### Pro Tips

- Eksperimen dengan proporsi
- Aksesoris bisa mengubah keseluruhan look
- Confidence adalah outfit terbaik!
    `,
    coverImage: "/andireview.jpg?height=600&width=1200",
    author: {
      name: "Agung Maulana",
      avatar: "/agung.jpg?height=100&width=100",
      role: "Head of Operations",
    },
    category: "Style Guide",
    tags: ["styling", "oversized", "outfit ideas"],
    publishedAt: "2024-01-05",
    readTime: "6 min read",
  },
  {
    id: "4",
    slug: "behind-the-scenes-eskajebe",
    title: "Behind the Scenes: Proses Pembuatan Produk ESKAJEBE",
    excerpt: "Intip proses kreatif dan produksi di balik setiap produk ESKAJEBE.",
    content: `
## From Idea to Reality

Setiap produk ESKAJEBE melalui proses panjang sebelum sampai ke tangan kamu. Yuk, intip behind the scenes-nya!

### 1. Riset & Ideation

Semuanya dimulai dari riset:
- Trend analysis
- Customer feedback
- Competitor research
- Mood board creation

### 2. Design Process

Tim kreatif kami bekerja untuk menciptakan desain yang:
- Relevan dengan target audience
- Timeless tapi tetap fresh
- Comfortable to wear

### 3. Material Selection

Kami sangat selektif dalam memilih bahan:
- Cotton combed 24s untuk kaos
- Premium fleece untuk hoodie
- Rigorous quality testing

### 4. Production

Proses produksi kami:
- Partner dengan konveksi lokal
- Quality control di setiap tahap
- Ethical manufacturing practices

### 5. Quality Check

Sebelum shipping:
- Visual inspection
- Size verification
- Packaging check

### 6. Ready to Ship!

Produk dikemas dengan love dan siap dikirim ke kamu!

Terima kasih sudah menjadi bagian dari journey ESKAJEBE!
    `,
    coverImage: "/andireview.jpg?height=600&width=1200",
    author: {
      name: "Dimas Ardian",
      avatar: "/botul.jpg?height=100&width=100",
      role: "Marketing Lead",
    },
    category: "Behind the Scenes",
    tags: ["behind the scenes", "production", "brand story"],
    publishedAt: "2024-01-01",
    readTime: "5 min read",
  },
  {
    id: "5",
    slug: "aksesoris-wajib-gen-z",
    title: "5 Aksesoris Wajib untuk Melengkapi Style Gen Z",
    excerpt: "Aksesoris yang bisa elevate outfit kamu ke level selanjutnya.",
    content: `
## Aksesoris = Game Changer

Outfit yang simple bisa terlihat 10x lebih keren dengan aksesoris yang tepat. Here's our top picks!

### 1. Chain Necklace

Layered chain necklace adalah must-have:
- Silver untuk cool tone
- Gold untuk warm tone
- Mix both untuk bold statement

### 2. Caps & Bucket Hats

Fungsi + fashion:
- Protect from sun
- Instant style upgrade
- Perfect for bad hair days

### 3. Rings

Stack your rings:
- Mix sizes
- Mix materials
- Keep it balanced

### 4. Crossbody Bag

Practical dan stylish:
- Hands-free
- Versatile
- Statement piece

### 5. Watches

Classic yang tidak pernah salah:
- Digital for sporty
- Analog for classic
- Smartwatch for tech lovers

### How to Style

- Less is more (tapi kadang more is more juga okay!)
- Match dengan outfit vibe
- Express your personality!
    `,
    coverImage: "/andireview.jpg?height=600&width=1200",
    author: {
      name: "Agung Maulana",
      avatar: "/agung.jpg?height=100&width=100",
      role: "Head of Operations",
    },
    category: "Style Guide",
    tags: ["aksesoris", "styling tips", "accessories"],
    publishedAt: "2023-12-28",
    readTime: "4 min read",
  },
  {
    id: "6",
    slug: "sustainable-fashion-guide",
    title: "Guide to Sustainable Fashion: Stylish dan Ramah Lingkungan",
    excerpt: "Bagaimana cara berbelanja fashion dengan lebih bijak dan ramah lingkungan.",
    content: `
## Fashion yang Bertanggung Jawab

Sebagai Gen Z, kita punya tanggung jawab untuk lebih mindful dalam berbelanja fashion. Here's how!

### Why Sustainable Fashion?

- Industri fashion adalah salah satu penyumbang polusi terbesar
- Fast fashion = waste
- Kita punya power untuk membuat perubahan

### Tips Sustainable Shopping

1. **Quality over Quantity**
   - Invest in timeless pieces
   - Pilih bahan yang durable

2. **Support Local Brands**
   - Kurangi carbon footprint
   - Dukung ekonomi lokal

3. **Care for Your Clothes**
   - Cuci dengan benar
   - Repair instead of replace

4. **Secondhand is Cool**
   - Thrift shopping
   - Swap dengan teman

5. **Mindful Purchasing**
   - Ask: "Do I really need this?"
   - Wait 24 hours before buying

### ESKAJEBE's Commitment

Di ESKAJEBE, kami berkomitmen untuk:
- Produksi yang ethical
- Bahan berkualitas = lebih awet
- Packaging yang minimal waste
- Supporting local manufacturers

Let's make fashion sustainable together!
    `,
    coverImage: "/andireview.jpg?height=600&width=1200",
    author: {
      name: "Bugard Mobin Cestar",
      avatar: "/bugard.jpg?height=100&width=100",
      role: "Founder",
    },
    category: "Lifestyle",
    tags: ["sustainable", "eco-friendly", "conscious fashion"],
    publishedAt: "2023-12-20",
    readTime: "6 min read",
  },
]

export const blogCategories = [
  { name: "All", slug: "all" },
  { name: "Style Guide", slug: "style-guide" },
  { name: "Trend", slug: "trend" },
  { name: "Behind the Scenes", slug: "behind-the-scenes" },
  { name: "Lifestyle", slug: "lifestyle" },
]

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getBlogsByCategory(category: string): BlogPost[] {
  if (category === "all") return blogPosts
  return blogPosts.filter((p) => p.category.toLowerCase().replace(/\s+/g, "-") === category.toLowerCase())
}

export function getRelatedPosts(currentSlug: string, category: string): BlogPost[] {
  return blogPosts.filter((p) => p.slug !== currentSlug && p.category === category).slice(0, 3)
}
