# 💕 Wedding Invitation Website

Website undangan pernikahan modern dan elegan untuk **Siti & Ahmad**.

Dibuat dengan React, TypeScript, dan Tailwind CSS untuk memberikan pengalaman undangan digital yang memukau dan interaktif.

## 🎉 Fitur Utama

✨ **Hero Section** - Tampilan pembuka yang indah dengan animasi floating  
⏱️ **Countdown Timer** - Timer hitung mundur otomatis hingga hari H  
👰 **Profil Pasangan** - Informasi lengkap tentang pengantin dengan foto  
📅 **Detail Acara** - Jadwal acara (akad nikah dan resepsi)  
🗺️ **Maps Lokasi** - Peta interaktif lokasi acara dengan Google Maps  
📸 **Galeri Foto** - Koleksi foto engagement, prewedding, dan love story  
📝 **RSVP Form** - Form konfirmasi kehadiran yang responsif dan interaktif  
🎵 **Musik Background** - Audio player dengan kontrol volume  
✨ **Animasi Scroll** - Animasi halus saat halaman di-scroll  
📱 **Responsive Design** - Optimal di semua ukuran layar (mobile, tablet, desktop)

## 🛠️ Stack Teknologi

### Frontend Stack
- **React 19** - Modern UI library dengan hooks
- **TypeScript** - Type safety dan better DX
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Lightning-fast build tool
- **React Icons** - Comprehensive icon library
- **React Scroll** - Smooth scroll navigation
- **AOS (Animate On Scroll)** - Scroll-triggered animations

### Styling & Design
- **Color Palette**: Gold (#D4A574), Pastel (#FFF5F0), Dark Brown (#8B6B47)
- **Typography**: Poppins (sans-serif), Cormorant Garamond (serif)
- **Responsive**: Mobile-first design approach
- **Animations**: Tailwind CSS + AOS library

## 📁 Struktur Folder

```
wedding-site/
├── src/
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.tsx              # Hero section dengan animasi
│   │   │   ├── Countdown.tsx         # Countdown timer component
│   │   │   ├── Couple.tsx            # Profil pasangan
│   │   │   ├── EventDetails.tsx      # Detail jadwal acara
│   │   │   ├── Gallery.tsx           # Galeri foto dengan filter
│   │   │   └── RSVP.tsx              # Form RSVP interaktif
│   │   ├── Header.tsx                # Navigation header
│   │   ├── Footer.tsx                # Footer dengan social links
│   │   ├── LocationMap.tsx           # Google Maps integration
│   │   └── AudioPlayer.tsx           # Background music player
│   ├── hooks/
│   │   └── useCountdown.ts           # Custom hook untuk countdown timer
│   ├── utils/
│   │   └── constants.ts              # Konstanta & wedding data
│   ├── data/
│   │   └── gallery.ts                # Gallery images data
│   ├── App.tsx                       # Main application component
│   ├── main.tsx                      # React entry point
│   └── index.css                     # Global styles & Tailwind directives
├── public/
│   ├── images/                       # Folder untuk gambar
│   └── music/                        # Folder untuk musik
├── tailwind.config.js                # Tailwind CSS configuration
├── postcss.config.js                 # PostCSS configuration
├── vite.config.ts                    # Vite build configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Project dependencies
└── README.md                         # This file
```

## 🚀 Panduan Instalasi

### 1. Download/Clone Project
```bash
cd wedding-site
```

### 2. Install Dependencies
```bash
npm install
```

Packages yang akan diinstall:
- react@^19.2.0
- react-dom@^19.2.0
- react-scroll@^1.9.0
- react-icons@^5.0.1
- aos@^2.3.4
- tailwindcss@^3.4.1
- autoprefixer@^10.4.16

### 3. Development Mode
```bash
npm run dev
```
Website akan running di `http://localhost:5173`

### 4. Production Build
```bash
npm run build
```
Output akan masuk ke folder `dist/`

### 5. Preview Production Build
```bash
npm run preview
```

## 📝 Kustomisasi

### A. Mengubah Data Pengantin

Edit file [src/utils/constants.ts](src/utils/constants.ts):

```typescript
export const WEDDING_DATA = {
  weddingDate: new Date('2026-06-15'), // Ubah tanggal pernikahan
  bride: {
    name: 'Nama Pengantin Wanita',
    nickname: 'Panggilan',
    age: 28,
    bio: 'Deskripsi singkat',
    phone: '08123456789',
    instagram: '@instagram_handle',
  },
  groom: {
    name: 'Nama Pengantin Pria',
    nickname: 'Panggilan',
    age: 30,
    bio: 'Deskripsi singkat',
    phone: '08234567890',
    instagram: '@instagram_handle',
  },
  location: {
    name: 'Nama Venue',
    address: 'Alamat lengkap venue',
    lat: -6.1745,        // Latitude
    lng: 106.8227,       // Longitude
    phone: '021-99999999',
    maps: 'https://maps.google.com/...',
  },
  schedule: {
    akad: {
      date: '15 Juni 2026',
      time: '08:00 - 09:30 WIB',
      location: 'Nama Venue',
    },
    reception: {
      date: '15 Juni 2026',
      time: '10:00 - 17:00 WIB',
      location: 'Nama Venue',
    },
  },
};
```

### B. Mengubah Warna & Tema

Edit file [tailwind.config.js](tailwind.config.js):

```javascript
theme: {
  extend: {
    colors: {
      'primary': '#D4A574',    // Warna utama (emas)
      'secondary': '#FFF5F0',  // Warna latar kedua
      'accent': '#8B6B47',     // Warna accent (coklat)
      'light': '#FFFBF7',      // Warna terang
      'dark': '#2D2D2D',       // Warna gelap
    },
  },
}
```

**Color Suggestions:**
- Elegant Gold: `#D4A574`
- Soft Pink: `#FFF5F0`
- Cream: `#FFFBF7`
- Rose Gold: `#B76E79`
- Blush: `#FFE4E1`

### C. Mengubah Typography

Di [tailwind.config.js](tailwind.config.js):

```javascript
fontFamily: {
  'serif': ['Georgia', 'serif'],
  'sans': ['Poppins', 'sans-serif'],
  'elegant': ['Cormorant Garamond', 'serif'],
}
```

Atau gunakan font dari Google Fonts di [src/index.css](src/index.css)

### D. Menambah Foto ke Galeri

Edit file [src/data/gallery.ts](src/data/gallery.ts):

```typescript
export const GALLERY_IMAGES = [
  {
    id: 1,
    url: 'https://link-ke-gambar.jpg',
    alt: 'Deskripsi foto',
    category: 'engagement', // Kategori: engagement, prewedding, lovestory
  },
  {
    id: 2,
    url: 'https://link-ke-gambar2.jpg',
    alt: 'Deskripsi foto 2',
    category: 'prewedding',
  },
  // Tambah lebih banyak...
];
```

### E. Mengubah Musik Background

Di file [src/components/AudioPlayer.tsx](src/components/AudioPlayer.tsx):

```tsx
<audio
  ref={audioRef}
  loop
  src="https://link-ke-musik.mp3"  // Ubah URL musik di sini
/>
```

Rekomendasi: Upload musik ke Cloudinary, Firebase Storage, atau CDN lainnya.

### F. Mengubah Google Maps API Key

Jika maps tidak berfungsi, dapatkan API key dari [Google Cloud Console](https://console.cloud.google.com/):

Di [src/components/LocationMap.tsx](src/components/LocationMap.tsx):

```tsx
key=AIzaSyA6bBY_wG5hZrVkuXYFmhPbQMFvnO8sKNA  // Ubah ke API key Anda
```

## 🎨 Komponen Detailed

### Hero Component
- Gradient background dengan decorative circles
- Animasi floating elements
- Responsive typography
- CTA button dengan hover effects
- Scroll indicator dengan bounce animation

### Countdown Component
- Custom hook `useCountdown` untuk real-time timer
- Format: Days, Hours, Minutes, Seconds
- Gradient cards dengan shadow effects
- Update setiap detik

### Couple Component
- Layout responsive (side-by-side di desktop, stacked di mobile)
- Image container dengan decorative border
- Bio section dengan metadata
- Stats section dengan highlights

### EventDetails Component
- Grid layout untuk multiple events
- Icon integration dengan react-icons
- Location card dengan map link
- Responsive spacing dan typography

### Gallery Component
- Filter buttons (All, Engagement, Prewedding, Love Story)
- Grid layout responsive
- Lightbox modal untuk full-size viewing
- Smooth hover animations

### RSVP Component
- Form validation
- Dynamic fields (guests count muncul jika akan hadir)
- Success state dengan celebration icon
- Form reset setelah submit

### Audio Player
- Fixed positioning di bottom-right
- Play/Pause toggle
- Mute button
- Volume slider (0-100%)
- Auto-loop untuk musik background

## 🎵 Audio Integration

Dukungan format audio: MP3, WAV, OGG, M4A

**Hosting Options:**
- Firebase Storage
- AWS S3
- Cloudinary
- GitHub Releases
- Netlify Large Media

## ✨ Animasi & Effects

### AOS (Animate On Scroll)
- Fade in pada scroll
- Slide down pada viewport
- Scale up animations
- Custom duration & delay
- Trigger: once = false (repeat setiap kali)

### Tailwind Animations
```css
animate-float      /* Floating up-down */
animate-bounce     /* Bounce animation */
animate-fade-in    /* Fade in */
animate-slide-down /* Slide dari atas */
animate-scale-up   /* Scale dari kecil ke besar */
```

### Interactive Effects
- Hover scale transforms
- Color transitions
- Shadow animations
- Border animations

## 🔄 State Management

Menggunakan React Hooks:
- **useState**: Form state, modal, audio controls
- **useEffect**: Timer updates, AOS initialization
- **useRef**: Audio element reference
- **Custom Hook**: useCountdown untuk countdown logic

## 📱 Responsive Breakpoints

| Breakpoint | Width | Usage |
|-----------|-------|-------|
| Mobile | < 640px | sm: |
| Tablet | 640px - 768px | md: |
| Desktop | 768px+ | lg: |
| Large | 1024px+ | xl: |

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm run build
# Drag & drop 'dist' folder ke Netlify
```

### Option 3: GitHub Pages
```bash
# Update vite.config.ts dengan base URL
npm run build
# Push ke gh-pages branch
```

### Option 4: Self-hosted
1. Build project: `npm run build`
2. Upload `dist` folder ke web server
3. Configure server untuk serve SPA (single page app)

## 🛡️ Best Practices

✅ **Performance**
- Lazy load images
- Optimize bundle size
- Use React.memo untuk expensive components

✅ **Accessibility**
- Add alt text ke semua images
- Use semantic HTML
- Ensure good contrast ratios
- Add ARIA labels

✅ **SEO**
- Add meta tags di HTML
- Use semantic structure
- Mobile-friendly design
- Fast loading time

## 📦 Dependensi Utama

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-scroll": "^1.9.0",
  "react-icons": "^5.0.1",
  "aos": "^2.3.4",
  "tailwindcss": "^3.4.1",
  "typescript": "~5.9.3",
  "vite": "^7.2.4"
}
```

## 🐛 Troubleshooting

### Maps tidak muncul
- Pastikan Google Maps API key valid
- Check API quotas di Google Cloud Console
- Verifikasi API restrictions

### Audio tidak memutar
- Check browser autoplay policy
- Verify audio file URL accessible
- Try different audio formats

### Styling tidak apply
- Run `npm install` untuk ensure Tailwind installed
- Check tailwind.config.js is correct
- Rebuild dengan `npm run dev`

### TypeScript errors
- Run `npm install` untuk update types
- Clear `.tsconfig` cache
- Restart TypeScript server di editor

## 📄 Lisensi

Project ini bebas digunakan dan dimodifikasi sesuai kebutuhan untuk keperluan pribadi maupun komersial.

## 🤝 Kontribusi

Jika ingin berkontribusi atau memberikan saran improvement, silakan submit issue atau pull request.

## 💬 Support & Contact

Untuk bantuan atau pertanyaan:
- 📧 Email: support@sitiahmed.com
- 📱 WhatsApp: +62-812-3456-789
- 📷 Instagram: @sitinurhaliza @ahmadhdyt

---

<div align="center">

### ✨ Made with ❤️ for Siti & Ahmad ✨

**Semoga pernikahan ini menjadi awal yang indah untuk selamanya. Amin! 🥂**

</div>
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
