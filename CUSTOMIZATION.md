# 🎨 Customization Guide

Panduan lengkap untuk customize wedding invitation website sesuai kebutuhan Anda.

## 📋 Daftar Kustomisasi Cepat

| Fitur | File | Kesulitan |
|-------|------|-----------|
| Data Pengantin | `src/utils/constants.ts` | ⭐ Mudah |
| Warna & Tema | `tailwind.config.js` | ⭐ Mudah |
| Galeri Foto | `src/data/gallery.ts` | ⭐ Mudah |
| Musik Background | `src/components/AudioPlayer.tsx` | ⭐ Mudah |
| Google Maps | `src/components/LocationMap.tsx` | ⭐⭐ Medium |
| Form RSVP | `src/components/sections/RSVP.tsx` | ⭐⭐ Medium |
| Animasi | `src/index.css` | ⭐⭐⭐ Sulit |

## 🎯 Kustomisasi Prioritas

### Priority 1️⃣: HARUS (15 menit)

```typescript
// src/utils/constants.ts
WEDDING_DATA = {
  weddingDate: new Date('2026-06-15'),  // Ubah tanggal
  bride: { name: 'Nama Anda', ... },    // Ubah nama
  groom: { name: 'Nama Pasangan', ... }, // Ubah nama
  location: { ... }                     // Ubah lokasi
}
```

### Priority 2️⃣: SANGAT PENTING (30 menit)

- [ ] Foto pengantin (replace placeholder)
- [ ] Foto galeri (update gallery.ts)
- [ ] Warna tema (tailwind.config.js)
- [ ] Google Maps (dapatkan API key)

### Priority 3️⃣: PENTING (1 jam)

- [ ] Musik background (audio player)
- [ ] Form RSVP (setup endpoint)
- [ ] Social links (Instagram, Facebook)
- [ ] Metadata & SEO

### Priority 4️⃣: OPSIONAL (sesuai kebutuhan)

- [ ] Animasi custom
- [ ] Font custom
- [ ] Dark mode
- [ ] Multi-language support

## 🎨 A. Customization By Feature

### A.1 Data Pengantin & Lokasi

**File:** `src/utils/constants.ts`

```typescript
export const WEDDING_DATA = {
  // Tanggal pernikahan
  weddingDate: new Date('2026-06-15'),
  
  // Data pengantin wanita
  bride: {
    name: 'Siti Nurhaliza',           // Nama lengkap
    nickname: 'Siti',                 // Nama panggilan
    age: 28,                          // Umur
    bio: 'Profesional muda...',       // Deskripsi singkat
    phone: '08123456789',             // No telpon
    instagram: '@sitinurhaliza',      // Instagram
  },
  
  // Data pengantin pria
  groom: {
    name: 'Ahmad Hidayat',
    nickname: 'Ahmad',
    age: 30,
    bio: 'Pengusaha muda...',
    phone: '08234567890',
    instagram: '@ahmadhdyt',
  },
  
  // Lokasi acara
  location: {
    name: 'Grand Ballroom Emerald Hotel',  // Nama venue
    address: 'Jl. Merdeka No. 123',        // Alamat
    lat: -6.1745,                         // Latitude (dari Google Maps)
    lng: 106.8227,                        // Longitude
    phone: '021-99999999',                // Telpon venue
    maps: 'https://maps.google.com/...',  // Link Google Maps
  },
  
  // Jadwal acara
  schedule: {
    akad: {
      date: '15 Juni 2026',
      time: '08:00 - 09:30 WIB',
      location: 'Grand Ballroom Emerald Hotel',
    },
    reception: {
      date: '15 Juni 2026',
      time: '10:00 - 17:00 WIB',
      location: 'Grand Ballroom Emerald Hotel',
    },
  },
};
```

### A.2 Warna & Tema

**File:** `tailwind.config.js`

```javascript
colors: {
  'primary': '#D4A574',    // Warna utama (header, buttons)
  'secondary': '#FFF5F0',  // Warna background halus
  'accent': '#8B6B47',     // Warna text heading
  'light': '#FFFBF7',      // Warna background terang
  'dark': '#2D2D2D',       // Warna text gelap
}
```

**Color Palettes Siap Pakai:**

#### Elegant Gold (Default)
```javascript
primary: '#D4A574',    // Gold
secondary: '#FFF5F0',  // Soft Blush
accent: '#8B6B47',     // Dark Brown
light: '#FFFBF7',      // Cream
dark: '#2D2D2D',       // Dark Gray
```

#### Rose Gold
```javascript
primary: '#B76E79',    // Rose Gold
secondary: '#FFE4E8',  // Light Pink
accent: '#8B5A5A',     // Deep Rose
light: '#FFF8F9',      // Very Light Pink
dark: '#2D2D2D',
```

#### Soft Blush
```javascript
primary: '#E8B4C8',    // Blush Pink
secondary: '#FFF0F5',  // Lavender Blush
accent: '#C97C8A',     // Darker Blush
light: '#FFFBFD',      // Almost White
dark: '#2D2D2D',
```

#### Sapphire Blue
```javascript
primary: '#4A7BA7',    // Sapphire
secondary: '#E8F1F7',  // Light Blue
accent: '#2D5282',     // Dark Blue
light: '#F7FAFC',      // Ice Blue
dark: '#1A202C',
```

#### Emerald Green
```javascript
primary: '#3C9D6D',    // Emerald
secondary: '#E8F5F0',  // Mint
accent: '#2D6A4F',     // Dark Green
light: '#F0FDF8',      // Light Mint
dark: '#1B3A2A',
```

### A.3 Galeri Foto

**File:** `src/data/gallery.ts`

```typescript
export const GALLERY_IMAGES = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-xxx?w=600&h=600&fit=crop',
    alt: 'Foto engagement di pantai',
    category: 'engagement',  // engagement, prewedding, lovestory
  },
  // Tambah lebih banyak...
];
```

**Cara mendapatkan URL foto:**

1. **Dari Unsplash:**
   - Buka [unsplash.com](https://unsplash.com)
   - Cari "couple" atau "wedding"
   - Klik foto → Copy link URL
   - Format: `https://images.unsplash.com/photo-xxx`

2. **Dari Pexels:**
   - Buka [pexels.com](https://pexels.com)
   - Cari foto
   - Klik → Copy link
   - Format: `https://images.pexels.com/photos/xxx`

3. **Upload sendiri (Cloudinary):**
   - Daftar di [cloudinary.com](https://cloudinary.com)
   - Upload foto
   - Copy secure URL
   - Format: `https://res.cloudinary.com/...`

### A.4 Musik Background

**File:** `src/components/AudioPlayer.tsx`

```tsx
<audio
  ref={audioRef}
  loop
  src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
/>
```

**Sumber musik gratis:**

1. **Epidemic Sound** - Premium tapi free trial
2. **Bensound** - [bensound.com](https://www.bensound.com) - Instrumental
3. **Free Music Archive** - [freemusicarchive.org](https://freemusicarchive.org)
4. **YouTube Audio Library** - Gratis (login Google)
5. **Cloudinary** - Upload custom musik

### A.5 Font Custom

**File:** `src/index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Montserrat:wght@400;600&display=swap');
```

```javascript
// tailwind.config.js
fontFamily: {
  'elegant': ['Playfair Display', 'serif'],
  'sans': ['Montserrat', 'sans-serif'],
}
```

**Font Recommendations:**

**Elegant/Serif:**
- Cormorant Garamond ✓ (current)
- Playfair Display
- EB Garamond
- Cinzel

**Modern/Sans:**
- Poppins ✓ (current)
- Montserrat
- DM Sans
- Lato

[Browse Google Fonts](https://fonts.google.com)

### A.6 Google Maps

**File:** `src/components/LocationMap.tsx`

Pastikan API key valid:

```typescript
src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(address)}`}
```

**Dapatkan API Key:**
1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru
3. Enable "Maps Embed API"
4. Buat API Key (Credentials)
5. Restrict ke domain Anda
6. Copy & paste ke code

## 🎭 B. Advanced Customization

### B.1 Menambah Section Baru

1. Buat component baru di `src/components/sections/`
2. Import di `src/App.tsx`
3. Add ke main layout

```typescript
// src/components/sections/NewSection.tsx
export const NewSection = () => {
  return (
    <section id="new-section" className="py-20">
      {/* Content */}
    </section>
  );
};
```

```typescript
// src/App.tsx
import { NewSection } from './components/sections/NewSection';

<main className="pt-16">
  {/* ... */}
  <NewSection />
  {/* ... */}
</main>
```

### B.2 Custom Animasi

Edit `src/index.css`:

```css
@keyframes customFloat {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(5deg); }
}

.animate-custom-float {
  animation: customFloat 4s ease-in-out infinite;
}
```

Edit `tailwind.config.js`:

```javascript
animation: {
  'custom-float': 'customFloat 4s ease-in-out infinite',
}
```

### B.3 Custom Colors di Component

```tsx
// Use Tailwind arbitrary values
<div className="bg-[#custom-hex-color] text-[#another-color]">
  {/* Content */}
</div>
```

## 🔧 C. Integration Guides

### C.1 RSVP Form Backend Integration

**Option 1: Formspree (Gratis)**

```typescript
// src/components/sections/RSVP.tsx
const handleSubmit = async (e) => {
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  // ...
};
```

**Option 2: Firebase**

```typescript
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const db = getFirestore();
await addDoc(collection(db, 'rsvp'), formData);
```

**Option 3: SendGrid / Mailgun**

Kirim email ke inbox Anda saat ada RSVP.

### C.2 Share Buttons

```tsx
// Share ke WhatsApp
const shareMessage = 'Saya mengundang Anda ke pernikahan saya!';
window.open(`https://wa.me/?text=${encodeURIComponent(shareMessage)}`);

// Share ke Facebook
window.open(`https://facebook.com/sharer/sharer.php?u=${window.location.href}`);

// Share ke Instagram
// (harus manual copy link)
```

## ✨ D. Performance Optimization

### D.1 Image Optimization

```tsx
// Lazy load images
<img
  src={imageUrl}
  alt="Description"
  loading="lazy"
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

### D.2 Bundle Size

```bash
# Analisis bundle
npm run build --analyze
```

### D.3 Lighthouse Score

1. Buka DevTools (F12)
2. Tab "Lighthouse"
3. Run audit
4. Fix issues

## 🎯 Practical Examples

### Example 1: Simple Pink Theme

```javascript
// tailwind.config.js
colors: {
  'primary': '#FFB6C1',     // Light Pink
  'secondary': '#FFE4E1',   // Misty Rose
  'accent': '#FF69B4',      // Hot Pink
  'light': '#FFF0F5',       // Lavender Blush
  'dark': '#2D2D2D',
}
```

### Example 2: Modern Minimalist

```javascript
colors: {
  'primary': '#000000',     // Black
  'secondary': '#F5F5F5',   // Light Gray
  'accent': '#666666',      // Gray
  'light': '#FFFFFF',       // White
  'dark': '#000000',
}
```

### Example 3: Nature Green

```javascript
colors: {
  'primary': '#6B8E23',     // Olive
  'secondary': '#F0FFF0',   // Honeydew
  'accent': '#228B22',      // Forest Green
  'light': '#FFFACD',       // Lemon Chiffon
  'dark': '#1A3A1A',
}
```

## 📱 E. Mobile Customization

```tsx
// Use Tailwind responsive prefixes
<div className="grid md:grid-cols-2 gap-4">
  {/* Mobile: 1 column, Desktop: 2 columns */}
</div>

<h1 className="text-2xl md:text-4xl lg:text-6xl">
  {/* Text size responsive */}
</h1>
```

## 🚀 Testing Customization

```bash
# Development mode - refresh otomatis
npm run dev

# Production build - test sebelum deploy
npm run build
npm run preview
```

## 📚 Further Resources

- [Tailwind Customization](https://tailwindcss.com/docs/configuration)
- [React Components](https://react.dev/learn)
- [TypeScript Guide](https://www.typescriptlang.org/docs/)
- [Web Design Tips](https://www.smashingmagazine.com/)

---

**Happy Customizing! 🎨**
