# Sate Taichan Perintis — Website Resmi

Website F&B modern berkonsep **Dark & Bold** untuk **Sate Taichan Perintis** (Danau Marakash, Bahagia, Kecamatan Babelan, Kabupaten Bekasi, Jawa Barat 17610).

## Stack Teknologi

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Struktur Proyek

```text
src/
├── app/
│   ├── globals.css          # Konfigurasi Tailwind & tema gelap
│   ├── layout.tsx           # Metadata SEO & font (Bebas Neue + Plus Jakarta Sans)
│   └── page.tsx             # Halaman utama (Home, Menu, Catering, Lokasi, Kontak)
├── components/
│   ├── BeverageCard.tsx     # Kartu menu minuman
│   ├── BrandLogo.tsx        # Logo SVG placeholder (mudah diganti)
│   ├── CateringSection.tsx  # Tabel harga partai besar & form pre-order WhatsApp
│   ├── ContactSection.tsx   # Kartu kontak WhatsApp, Instagram, dan GrabFood
│   ├── Footer.tsx           # Footer dengan informasi outlet & navigasi
│   ├── Hero.tsx             # Hero section + ringkasan cerita brand & preview
│   ├── LocationSection.tsx  # Alamat, jam buka, & peta Google Maps
│   ├── MenuCard.tsx         # Kartu menu Sate Taichan & Lontong
│   ├── MenuSection.tsx      # Katalog Sate, Minuman (filter kategori), Paket, & alur order
│   ├── Navbar.tsx           # Navigasi sticky responsif mobile-first
│   ├── PackageCard.tsx      # Kartu paket spesial
│   └── Reveal.tsx           # Animasi reveal ringan berbasis IntersectionObserver
└── data/
    ├── catering.ts          # 19 tier harga bulk order (10–100 tusuk) & opsi acara
    ├── menu.ts              # Data terpusat Sate Menu, Beverages, dan Special Packages
    └── site.ts              # Informasi bisnis, kontak WhatsApp, Instagram, GrabFood, lokasi
public/
└── images/
    ├── atmosphere/          # night-atmosphere.jpg
    ├── hero/                # hero-taichan.jpg
    ├── menu/                # sate-daging.jpg, sate-kulit.jpg, sate-campur.jpg, sate-mentai.jpg, lontong.jpg, beverages.jpg
    └── packages/            # oishii-kuma-mentai.jpg
```

## Cara Mengganti Aset Foto & Harga

- **Mengganti Foto**: Timpa file di folder `public/images/...` dengan nama file yang sama, atau ubah path di `src/data/menu.ts` dan `src/data/site.ts`.
- **Mengganti Logo**: Ubah `src/components/BrandLogo.tsx` untuk memakai file logo resmi (`public/images/logo.png` atau SVG baru).
- **Mengubah Menu & Harga**: Edit `src/data/menu.ts` dan `src/data/catering.ts`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk build produksi:

```bash
npm run build
npm run start
```
