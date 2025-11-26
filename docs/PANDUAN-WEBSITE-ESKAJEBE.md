# PANDUAN LENGKAP MENGELOLA WEBSITE ESKAJEBE

Panduan ini dibuat agar siapapun (termasuk orang awam) bisa dengan mudah mengedit dan mengelola website ESKAJEBE.

---

## DAFTAR ISI

1. [Setup Awal di Komputer](#1-setup-awal-di-komputer)
2. [Struktur File Penting](#2-struktur-file-penting)
3. [Mengganti Logo dan Nama Brand](#3-mengganti-logo-dan-nama-brand)
4. [Mengelola Produk](#4-mengelola-produk)
5. [Mengelola Blog](#5-mengelola-blog)
6. [Mengubah Halaman About](#6-mengubah-halaman-about)
7. [Mengubah Halaman Contact](#7-mengubah-halaman-contact)
8. [Mengubah Link Social Media](#8-mengubah-link-social-media)
9. [Mengubah Nomor WhatsApp](#9-mengubah-nomor-whatsapp)
10. [Mengubah Foto-foto Website](#10-mengubah-foto-foto-website)
11. [Mengubah Peta Lokasi](#11-mengubah-peta-lokasi)
12. [Tips Tambahan](#12-tips-tambahan)

---

## 1. SETUP AWAL DI KOMPUTER

### Langkah 1: Install Software yang Dibutuhkan

1. **Download VS Code**: https://code.visualstudio.com/
2. **Download Node.js**: https://nodejs.org/ (pilih versi LTS)

### Langkah 2: Download Project dari v0

1. Di v0, klik tombol **3 titik (...)** di pojok kanan atas preview
2. Pilih **"Download ZIP"**
3. Extract file ZIP ke folder yang Anda inginkan (misal: `C:\Projects\eskajebe-website`)

### Langkah 3: Buka Project di VS Code

1. Buka VS Code
2. Klik **File > Open Folder**
3. Pilih folder project yang sudah di-extract

### Langkah 4: Install Dependencies dan Jalankan Website

1. Buka Terminal di VS Code: **View > Terminal** (atau tekan `Ctrl + ~`)
2. Ketik perintah berikut satu per satu:

\`\`\`bash
npm install
npm run dev
\`\`\`

3. Buka browser dan akses: `http://localhost:3000`

---

## 2. STRUKTUR FILE PENTING

\`\`\`
eskajebe-website/
│
├── app/                          # Halaman-halaman website
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Warna dan tema website
│   └── layout.tsx                # Layout utama (font, metadata)
│
├── components/                   # Komponen-komponen website
│   ├── navbar.tsx                # Menu navigasi atas
│   ├── footer.tsx                # Footer bawah
│   ├── hero-section.tsx          # Banner utama homepage
│   ├── about-content.tsx         # Isi halaman About
│   ├── contact-content.tsx       # Isi halaman Contact
│   └── checkout-content.tsx      # Halaman checkout (WhatsApp)
│
├── lib/                          # Data dan logika
│   ├── products.ts               # DATA PRODUK (paling sering diedit)
│   └── blog.ts                   # DATA BLOG/ARTIKEL
│
├── public/                       # Folder untuk gambar
│   └── (taruh gambar di sini)
│
└── docs/
    └── PANDUAN-WEBSITE-ESKAJEBE.md  # File panduan ini
\`\`\`

---

## 3. MENGGANTI LOGO DAN NAMA BRAND

### File yang diedit: `components/navbar.tsx` dan `components/footer.tsx`

### Langkah-langkah:

1. Buka file `components/navbar.tsx`
2. Cari teks `ESKAJEBE` (sekitar baris 45)
3. Ganti dengan nama brand Anda

**Sebelum:**
\`\`\`tsx
<Link href="/" className="text-2xl font-bold tracking-tighter">
  ESKAJEBE
</Link>
\`\`\`

**Sesudah:**
\`\`\`tsx
<Link href="/" className="text-2xl font-bold tracking-tighter">
  NAMA_BRAND_ANDA
</Link>
\`\`\`

4. Lakukan hal yang sama di file `components/footer.tsx`

### Jika ingin menggunakan gambar logo:

\`\`\`tsx
import Image from "next/image"

// Ganti teks ESKAJEBE dengan:
<Link href="/">
  <Image 
    src="/logo.png" 
    alt="Logo Brand" 
    width={150} 
    height={40} 
  />
</Link>
\`\`\`

**Catatan:** Taruh file logo Anda di folder `public/` dengan nama `logo.png`

---

## 4. MENGELOLA PRODUK

### File yang diedit: `lib/products.ts`

### Struktur Data Produk:

\`\`\`typescript
{
  id: "1",                              // ID unik (harus berbeda tiap produk)
  name: "Essential Oversized Tee",      // Nama produk
  slug: "essential-oversized-tee",      // URL (huruf kecil, pakai dash)
  price: 189000,                        // Harga (tanpa titik)
  originalPrice: 249000,                // Harga coret (opsional, hapus jika tidak ada)
  description: "Deskripsi produk...",   // Deskripsi lengkap
  images: [                             // Foto produk (minimal 1)
    "/nama-foto-1.jpg",
    "/nama-foto-2.jpg",
    "/nama-foto-3.jpg"
  ],
  category: "T-Shirt",                  // Kategori: T-Shirt, Hoodie, Pants, Accessories
  sizes: ["S", "M", "L", "XL", "XXL"],  // Ukuran tersedia
  colors: ["Black", "White", "Grey"],   // Warna tersedia
  material: "Cotton Combed 24s",        // Bahan
  stock: 150,                           // Stok
  rating: 4.8,                          // Rating (1-5)
  reviews: 324,                         // Jumlah review
  isNew: true,                          // true = tampil badge "New"
  isBestSeller: true,                   // true = tampil badge "Best Seller"
}
\`\`\`

### Cara Menambah Produk Baru:

1. Buka file `lib/products.ts`
2. Scroll ke bawah array `products`
3. Tambahkan produk baru sebelum tanda `]` terakhir:

\`\`\`typescript
export const products: Product[] = [
  // ... produk lainnya ...
  
  // PRODUK BARU
  {
    id: "9",
    name: "Nama Produk Baru",
    slug: "nama-produk-baru",
    price: 200000,
    description: "Deskripsi produk baru...",
    images: ["/produk-baru.jpg"],
    category: "T-Shirt",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White"],
    material: "Cotton Combed 24s",
    stock: 100,
    rating: 5.0,
    reviews: 0,
    isNew: true,
  },
]
\`\`\`

### Cara Mengubah Produk:

1. Cari produk berdasarkan `name` atau `id`
2. Edit nilai yang ingin diubah
3. Save file

### Cara Menghapus Produk:

1. Cari produk yang ingin dihapus
2. Hapus seluruh blok `{ ... },` produk tersebut
3. Save file

### Cara Mengubah Kategori:

Kategori sudah otomatis terbaca dari field `category` di setiap produk. 
Kategori yang tersedia: "T-Shirt", "Hoodie", "Pants", "Accessories"

Untuk menambah kategori baru, edit bagian `categories` di bawah array products:

\`\`\`typescript
export const categories = [
  { name: "All", slug: "all", count: products.length },
  { name: "T-Shirt", slug: "t-shirt", count: products.filter((p) => p.category === "T-Shirt").length },
  // Tambah kategori baru:
  { name: "Jacket", slug: "jacket", count: products.filter((p) => p.category === "Jacket").length },
]
\`\`\`

---

## 5. MENGELOLA BLOG

### File yang diedit: `lib/blog.ts`

### Struktur Data Blog:

\`\`\`typescript
{
  id: "1",                                    // ID unik
  slug: "judul-artikel-url",                  // URL (huruf kecil, pakai dash)
  title: "Judul Artikel",                     // Judul yang ditampilkan
  excerpt: "Ringkasan singkat artikel...",    // Preview 1-2 kalimat
  content: `
    ## Sub Judul

    Isi paragraf artikel...

    ### Sub Sub Judul

    Isi lainnya...
  `,                                          // Isi artikel (format Markdown)
  coverImage: "/blog-cover.jpg",              // Foto cover
  author: {
    name: "Nama Penulis",
    avatar: "/foto-penulis.jpg",
    role: "Jabatan",
  },
  category: "Style Guide",                    // Kategori blog
  tags: ["tag1", "tag2"],                     // Tag artikel
  publishedAt: "2024-01-15",                  // Tanggal publish
  readTime: "5 min read",                     // Estimasi waktu baca
}
\`\`\`

### Cara Menambah Artikel Baru:

1. Buka file `lib/blog.ts`
2. Tambahkan artikel baru di array `blogPosts`:

\`\`\`typescript
{
  id: "7",
  slug: "artikel-baru-saya",
  title: "Judul Artikel Baru Saya",
  excerpt: "Ini adalah ringkasan artikel...",
  content: `
## Pendahuluan

Tulis isi artikel di sini...

## Bagian 1

Lanjutan artikel...
  `,
  coverImage: "/blog/artikel-baru.jpg",
  author: {
    name: "Nama Anda",
    avatar: "/team/foto-anda.jpg",
    role: "Admin",
  },
  category: "Lifestyle",
  tags: ["tips", "fashion"],
  publishedAt: "2024-12-01",
  readTime: "4 min read",
}
\`\`\`

### Format Penulisan Konten (Markdown):

\`\`\`markdown
## Judul Besar (H2)
### Judul Sedang (H3)

Paragraf biasa ditulis seperti ini.

**Teks tebal** menggunakan dua bintang.
*Teks miring* menggunakan satu bintang.

- Item list 1
- Item list 2
- Item list 3

1. Numbered list 1
2. Numbered list 2
\`\`\`

---

## 6. MENGUBAH HALAMAN ABOUT

### File yang diedit: `components/about-content.tsx`

### Mengubah Our Journey (Cerita Brand):

Cari bagian "Our Journey" dan edit teks:

\`\`\`tsx
<div className="space-y-4 text-muted-foreground leading-relaxed">
  <p>
    Dimulai dari tahun 2023, ESKAJEBE hadir sebagai jawaban... 
    // GANTI DENGAN CERITA BRAND ANDA
  </p>
  <p>
    Nama ESKAJEBE sendiri terinspirasi dari...
    // GANTI DENGAN CERITA BRAND ANDA
  </p>
</div>
\`\`\`

### Mengubah Team (Meet Our Team):

Cari array `team` di bagian atas file:

\`\`\`typescript
const team = [
  { 
    name: "Nama Orang 1",           // Ganti nama
    role: "Founder & CEO",          // Ganti jabatan
    image: "/team/orang1.jpg"       // Ganti foto (taruh di public/team/)
  },
  { 
    name: "Nama Orang 2", 
    role: "Creative Director", 
    image: "/team/orang2.jpg" 
  },
  // Tambah atau hapus anggota team sesuai kebutuhan
]
\`\`\`

### Mengubah Statistik:

Cari array `stats`:

\`\`\`typescript
const stats = [
  { value: "2K+", label: "Happy Customers" },   // Ganti angka
  { value: "50+", label: "Products" },          // Ganti angka
  { value: "15+", label: "Cities Reached" },    // Ganti angka
  { value: "4.9", label: "Average Rating" },    // Ganti angka
]
\`\`\`

### Mengubah Values:

Cari array `values`:

\`\`\`typescript
const values = [
  {
    icon: Users,                                    // Icon (jangan diubah)
    title: "Community First",                       // Ganti judul
    description: "Deskripsi value...",              // Ganti deskripsi
  },
  // ... values lainnya
]
\`\`\`

---

## 7. MENGUBAH HALAMAN CONTACT

### File yang diedit: `components/contact-content.tsx`

### Mengubah Info Kontak:

Cari array `contactInfo`:

\`\`\`typescript
const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@eskajebe.com",              // GANTI EMAIL ANDA
    href: "mailto:hello@eskajebe.com",        // GANTI EMAIL ANDA
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+62 812 3456 7890",               // GANTI NOMOR TELEPON
    href: "tel:+6281234567890",               // GANTI NOMOR TELEPON
  },
  {
    icon: MapPin,
    title: "Address",
    value: "Jl. Fashion No. 123, Bandung",    // GANTI ALAMAT
    href: "#",
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Mon - Fri, 09:00 - 18:00",        // GANTI JAM OPERASIONAL
    href: "#",
  },
]
\`\`\`

---

## 8. MENGUBAH LINK SOCIAL MEDIA

### File yang diedit: `components/footer.tsx` dan `components/contact-content.tsx`

### Di Footer (`components/footer.tsx`):

Cari bagian social media buttons:

\`\`\`tsx
<Button variant="ghost" size="icon" className="hover:bg-background/10" asChild>
  <a href="https://instagram.com/USERNAME_INSTAGRAM_ANDA" target="_blank" rel="noopener noreferrer">
    <Instagram className="h-5 w-5" />
  </a>
</Button>
<Button variant="ghost" size="icon" className="hover:bg-background/10" asChild>
  <a href="https://twitter.com/USERNAME_TWITTER_ANDA" target="_blank" rel="noopener noreferrer">
    <Twitter className="h-5 w-5" />
  </a>
</Button>
<Button variant="ghost" size="icon" className="hover:bg-background/10" asChild>
  <a href="https://youtube.com/@CHANNEL_YOUTUBE_ANDA" target="_blank" rel="noopener noreferrer">
    <Youtube className="h-5 w-5" />
  </a>
</Button>
<Button variant="ghost" size="icon" className="hover:bg-background/10" asChild>
  <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
    <MessageCircle className="h-5 w-5" />
  </a>
</Button>
\`\`\`

### Cara Mengubah:

1. Ganti URL dengan link social media Anda:
   - Instagram: `https://instagram.com/USERNAME`
   - Twitter/X: `https://twitter.com/USERNAME`
   - TikTok: `https://tiktok.com/@USERNAME`
   - YouTube: `https://youtube.com/@CHANNELNAME`
   - WhatsApp: `https://wa.me/62XXXXXXXXXXXX` (format nomor tanpa + atau 0)

### Menambah Social Media Baru (misal TikTok):

1. Import icon di bagian atas file:
\`\`\`tsx
import { Instagram, Twitter, Youtube, MessageCircle } from 'lucide-react'
// Untuk TikTok, gunakan icon custom atau SVG
\`\`\`

2. Tambahkan button baru

---

## 9. MENGUBAH NOMOR WHATSAPP

### Ada 3 tempat yang perlu diubah:

### 1. WhatsApp Button Floating (`components/whatsapp-button.tsx`)
\`\`\`tsx
const whatsappNumber = "6281234567890" // GANTI DENGAN NOMOR ANDA
\`\`\`

### 2. Footer (`components/footer.tsx`)
\`\`\`tsx
<a href="https://wa.me/6281234567890" ...> // GANTI NOMOR
\`\`\`

### 3. Checkout ke WhatsApp (`components/checkout-content.tsx`)
\`\`\`tsx
const adminPhoneNumber = "6281234567890" // GANTI DENGAN NOMOR ADMIN
\`\`\`

### Format Nomor WhatsApp:
- Gunakan format: `62XXXXXXXXXXX`
- Tanpa tanda `+`
- Tanpa angka `0` di depan
- Contoh: `081234567890` → `6281234567890`

---

## 10. MENGUBAH FOTO-FOTO WEBSITE

### Langkah Umum:

1. Siapkan foto dengan ukuran yang sesuai
2. Rename file foto dengan nama yang deskriptif (huruf kecil, pakai dash)
3. Taruh foto di folder `public/`
4. Update path foto di file yang relevan

### Struktur Folder Foto yang Disarankan:

\`\`\`
public/
├── products/           # Foto produk
│   ├── kaos-hitam-1.jpg
│   ├── kaos-hitam-2.jpg
│   └── hoodie-abu-1.jpg
├── team/               # Foto tim
│   ├── founder.jpg
│   └── designer.jpg
├── blog/               # Foto blog
│   ├── artikel-1.jpg
│   └── artikel-2.jpg
├── hero/               # Foto hero/banner
│   └── hero-main.jpg
└── logo.png            # Logo
\`\`\`

### Mengubah Foto Produk:

1. Taruh foto baru di `public/products/`
2. Buka `lib/products.ts`
3. Edit array `images`:

\`\`\`typescript
images: [
  "/products/nama-produk-depan.jpg",
  "/products/nama-produk-belakang.jpg",
  "/products/nama-produk-detail.jpg"
],
\`\`\`

### Mengubah Foto Hero (Banner Utama Homepage):

1. Buka `components/hero-section.tsx`
2. Cari bagian Image:

\`\`\`tsx
<Image
  src="/hero/banner-utama.jpg"  // GANTI DENGAN PATH FOTO ANDA
  alt="ESKAJEBE Fashion"
  fill
  className="object-cover"
  priority
/>
\`\`\`

### Mengubah Foto Team:

1. Taruh foto di `public/team/`
2. Buka `components/about-content.tsx`
3. Edit array `team`:

\`\`\`typescript
const team = [
  { name: "Nama", role: "Jabatan", image: "/team/foto-1.jpg" },
]
\`\`\`

### Ukuran Foto yang Disarankan:

| Jenis Foto | Ukuran (px) | Rasio |
|------------|-------------|-------|
| Produk | 600 x 600 | 1:1 |
| Hero Banner | 1200 x 800 | 3:2 |
| Team | 400 x 400 | 1:1 |
| Blog Cover | 1200 x 600 | 2:1 |
| Logo | 300 x 80 | - |

---

## 11. MENGUBAH PETA LOKASI

### File yang diedit: `components/contact-content.tsx`

### Langkah-langkah Mendapatkan Embed Google Maps:

1. Buka **Google Maps** (maps.google.com)
2. Cari lokasi bisnis Anda
3. Klik tombol **Share** (Bagikan)
4. Pilih tab **Embed a map**
5. Copy kode embed yang diberikan

### Mengubah Peta di Website:

Cari bagian iframe di `components/contact-content.tsx`:

\`\`\`tsx
<iframe
  src="PASTE_LINK_EMBED_MAPS_ANDA_DI_SINI"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Lokasi Toko"
/>
\`\`\`

### Contoh Link Embed:

\`\`\`
https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d...
\`\`\`

---

## 12. TIPS TAMBAHAN

### Cara Menyimpan Perubahan:

1. Setelah edit file, tekan `Ctrl + S` untuk save
2. Website akan otomatis refresh (jika development server berjalan)

### Jika Ada Error:

1. Periksa apakah ada tanda merah di VS Code
2. Pastikan tidak ada kesalahan penulisan (typo)
3. Pastikan tanda kurung `{`, `}`, `[`, `]` sudah lengkap dan berpasangan
4. Pastikan string (teks) menggunakan tanda kutip yang benar `"` atau `'`

### Backup Sebelum Edit:

Selalu copy file yang akan diedit sebelum melakukan perubahan besar:
1. Klik kanan file
2. Copy
3. Paste di folder yang sama
4. Rename menjadi `namafile.backup.tsx`

### Deploy/Upload Website:

1. Push code ke GitHub
2. Connect repository ke Vercel (vercel.com)
3. Vercel akan otomatis deploy setiap ada perubahan

### Extension VS Code yang Membantu:

1. **Prettier** - Auto format code
2. **ES7+ React Snippets** - Shortcut React
3. **Tailwind CSS IntelliSense** - Autocomplete Tailwind

---

## QUICK REFERENCE CARD

| Yang Ingin Diubah | File yang Diedit |
|-------------------|------------------|
| Nama Brand/Logo | `navbar.tsx`, `footer.tsx` |
| Produk | `lib/products.ts` |
| Blog/Artikel | `lib/blog.ts` |
| Team & About | `about-content.tsx` |
| Contact Info | `contact-content.tsx` |
| Nomor WhatsApp | `checkout-content.tsx`, `footer.tsx`, `whatsapp-button.tsx` |
| Social Media | `footer.tsx`, `contact-content.tsx` |
| Peta Lokasi | `contact-content.tsx` |
| Warna/Tema | `app/globals.css` |
| Hero Banner | `hero-section.tsx` |

---

**Selamat mengelola website ESKAJEBE!**

Jika ada pertanyaan, silakan hubungi developer Anda.
