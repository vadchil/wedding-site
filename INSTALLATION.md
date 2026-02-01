# 📖 Installation Guide

Panduan lengkap instalasi dan setup Website Undangan Pernikahan.

## ✅ Prasyarat

Sebelum memulai, pastikan Anda memiliki:

- **Node.js** v18+ atau v20+ ([Download](https://nodejs.org/))
- **npm** v9+ atau **yarn** v3+ (biasanya included dengan Node.js)
- **Git** (untuk clone repository)
- **Code Editor** (VS Code recommended)

### Verifikasi Instalasi

```bash
# Check Node version
node --version  # Should be v18+

# Check npm version
npm --version   # Should be v9+

# Check git version (optional)
git --version
```

## 🚀 Langkah-Langkah Instalasi

### 1️⃣ Download/Clone Project

#### Opsi A: Download ZIP
1. Klik tombol "Code" di GitHub
2. Pilih "Download ZIP"
3. Extract folder ke lokasi yang diinginkan
4. Buka terminal di folder tersebut

#### Opsi B: Clone dengan Git
```bash
git clone https://github.com/username/wedding-site.git
cd wedding-site
```

### 2️⃣ Install Dependencies

```bash
npm install
```

Ini akan mengunduh semua packages yang diperlukan (React, Tailwind CSS, dll) ke folder `node_modules/`.

**Waktu tempuh**: ±2-5 menit (tergantung koneksi internet)

### 3️⃣ Setup Environment Variables (Opsional)

Jika Anda ingin menggunakan Google Maps dan features lainnya:

```bash
# Copy file contoh
cp .env.example .env.local
```

Edit `.env.local` dan masukkan:
```
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

### 4️⃣ Jalankan Development Server

```bash
npm run dev
```

Output akan seperti:
```
  VITE v7.2.4  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Buka browser dan kunjungi `http://localhost:5173/`

✨ Website Anda sekarang running!

## 🎨 Customization Quick Start

### 1. Ubah Data Pengantin

Edit [src/utils/constants.ts](../src/utils/constants.ts):

```typescript
export const WEDDING_DATA = {
  weddingDate: new Date('2026-06-15'),
  bride: {
    name: 'Nama Anda',
    nickname: 'Panggilan',
    age: 25,
    bio: 'Deskripsi singkat',
    phone: '08123456789',
    instagram: '@instagram_anda',
  },
  // ... ubah data lainnya
};
```

### 2. Ubah Warna Tema

Edit [tailwind.config.js](../tailwind.config.js):

```javascript
colors: {
  'primary': '#D4A574',    // Warna utama
  'secondary': '#FFF5F0',  // Warna background
  'accent': '#8B6B47',     // Warna text
}
```

**Rekomendasi warna:**
- Gold: `#D4A574`, `#DAA520`, `#FFD700`
- Pink: `#FFB6C1`, `#FFC0CB`, `#FFE4E1`
- Rose: `#CD919E`, `#DB7093`, `#FF69B4`

### 3. Tambah Foto Galeri

Edit [src/data/gallery.ts](../src/data/gallery.ts):

```typescript
{
  id: 1,
  url: 'https://link-ke-foto.jpg',
  alt: 'Deskripsi foto',
  category: 'engagement', // atau 'prewedding', 'lovestory'
},
```

**Upload Foto (Gratis):**
- [Unsplash](https://unsplash.com)
- [Pexels](https://pexels.com)
- [Cloudinary](https://cloudinary.com)

### 4. Ubah Musik Background

Di [src/components/AudioPlayer.tsx](../src/components/AudioPlayer.tsx):

```tsx
src="https://link-ke-musik.mp3"
```

**Upload Musik (Gratis):**
- [Cloudinary](https://cloudinary.com) - Video/Audio CDN
- [Firebase Storage](https://firebase.google.com)
- [Netlify Large Media](https://www.netlify.com)

## 🏗️ Build untuk Production

### Buat Production Build

```bash
npm run build
```

Ini akan:
- Membuat folder `dist/`
- Minify dan optimize code
- Siap untuk deployment

### Preview Production Build

```bash
npm run preview
```

Ini akan preview folder `dist/` secara lokal.

## 🌐 Deployment

### Option 1: Vercel (Recommended - FREE)

```bash
npm install -g vercel
vercel
```

Ikuti wizard dan akan langsung published!

### Option 2: Netlify (FREE)

1. Buka [netlify.com](https://netlify.com)
2. Drag & drop folder `dist/` ke Netlify
3. Done! Website live dalam 1 menit

### Option 3: GitHub Pages (FREE)

1. Push ke GitHub
2. Setup GitHub Actions untuk auto-deploy
3. Website serve dari `yourusername.github.io`

### Option 4: Traditional Hosting

```bash
npm run build
# Upload folder 'dist' ke hosting via FTP/cPanel
```

## ✅ Checklist Production

Sebelum publish, pastikan:

- [ ] Data pengantin sudah benar
- [ ] Foto galeri sudah diupload
- [ ] Musik background sudah benar
- [ ] Google Maps API key sudah valid
- [ ] RSVP form sudah dikonfigurasikan
- [ ] Build berhasil: `npm run build` ✓
- [ ] Preview OK: `npm run preview` ✓
- [ ] Mobile responsive (test di mobile)

## 🆘 Troubleshooting

### npm install error

**Solusi:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port 5173 sudah terpakai

```bash
# Gunakan port lain
npm run dev -- --port 3000
```

### Tailwind CSS tidak apply

```bash
# Rebuild Tailwind
npm install -D tailwindcss
npm run dev
```

### Maps tidak muncul

1. Pastikan Google Maps API key valid
2. Check API quotas di Google Cloud Console
3. Verify pembayaran method aktif

### Audio tidak memutar

1. Check URL audio accessible
2. Verifikasi CORS settings
3. Coba format audio lain (MP3 → WAV)

### Build gagal

```bash
# Clear cache dan rebuild
rm -rf dist node_modules package-lock.json
npm install
npm run build
```

## 📚 Dokumentasi Lanjut

- [README.md](../README.md) - Overview & features
- [src/](../src/) - Source code
- [Tailwind Docs](https://tailwindcss.com/docs)
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)

## 💬 Bantuan

Jika mengalami kendala:

1. Check [troubleshooting section](#-troubleshooting) di atas
2. Search issue di GitHub
3. Buat issue baru dengan detail error
4. Contact support

---

**Happy Wedding! 🥂**
