# 📁 Folder Structure & File Guide

Penjelasan lengkap struktur folder dan fungsi setiap file.

## 🌳 Tree Structure

```
wedding-site/
├── 📄 .env.example                 # Environment variables template
├── 📄 .gitignore                   # Git ignore rules
├── 📄 CUSTOMIZATION.md             # Panduan customization lengkap
├── 📄 INSTALLATION.md              # Panduan instalasi & setup
├── 📄 README.md                    # Overview & dokumentasi utama
├── 📄 index.html                   # HTML entry point
├── 📄 package.json                 # Project dependencies
├── 📄 package-lock.json            # Lock file untuk npm
├── 📄 postcss.config.js            # PostCSS configuration
├── 📄 tailwind.config.js           # Tailwind CSS configuration
├── 📄 tsconfig.json                # TypeScript root config
├── 📄 tsconfig.app.json            # TypeScript app config
├── 📄 tsconfig.node.json           # TypeScript node config
├── 📄 vite.config.ts               # Vite build configuration
├── 📄 eslint.config.js             # ESLint rules
│
├── 📂 public/                       # Static assets
│   ├── 📂 images/                  # Folder untuk gambar galeri
│   │   ├── photo-1.jpg
│   │   ├── photo-2.jpg
│   │   └── ...
│   ├── 📂 music/                   # Folder untuk musik background
│   │   └── background-music.mp3
│   └── favicon.svg                 # Favicon untuk browser tab
│
└── 📂 src/                         # Source code utama
    ├── 📂 components/              # React components
    │   ├── 📂 sections/            # Section components
    │   │   ├── Hero.tsx            # Hero section pembuka
    │   │   ├── Countdown.tsx       # Countdown timer
    │   │   ├── Couple.tsx          # Profil pengantin
    │   │   ├── EventDetails.tsx    # Detail jadwal acara
    │   │   ├── Gallery.tsx         # Galeri foto
    │   │   └── RSVP.tsx            # Form RSVP
    │   ├── index.ts                # Export all components
    │   ├── Header.tsx              # Navigation header
    │   ├── Footer.tsx              # Footer section
    │   ├── LocationMap.tsx         # Google Maps section
    │   └── AudioPlayer.tsx         # Background music player
    │
    ├── 📂 hooks/                   # Custom React hooks
    │   ├── index.ts                # Export all hooks
    │   └── useCountdown.ts         # Custom hook countdown timer
    │
    ├── 📂 utils/                   # Utility functions & constants
    │   ├── constants.ts            # Wedding data & color palette
    │   └── helpers.ts              # Helper functions
    │
    ├── 📂 data/                    # Data files
    │   └── gallery.ts              # Gallery images data
    │
    ├── 📂 types/                   # TypeScript type definitions
    │   └── index.ts                # All type definitions
    │
    ├── App.tsx                     # Root component
    ├── App.css                     # App styles (animations, etc)
    ├── index.css                   # Global styles & Tailwind directives
    └── main.tsx                    # React entry point
```

## 📄 File Structure Detail

### Root Level Files

#### `package.json`
**Tujuan:** Manage project dependencies dan scripts
**Edit kapan:** Ketika menambah package baru
```json
{
  "name": "wedding-site",
  "scripts": {
    "dev": "vite",              // Run development server
    "build": "tsc -b && vite build",  // Build production
    "lint": "eslint .",         // Check code quality
    "preview": "vite preview"   // Preview build
  },
  "dependencies": { ... },
  "devDependencies": { ... }
}
```

#### `tsconfig.json`
**Tujuan:** TypeScript compiler options
**Edit kapan:** Jarang (jika perlu mengubah TS behavior)

#### `vite.config.ts`
**Tujuan:** Vite bundler configuration
**Edit kapan:** Jarang (untuk optimize build)

#### `tailwind.config.js`
**Tujuan:** Tailwind CSS theme & plugins
**Edit kapan:** Sering (untuk mengubah warna, fonts, animations)
```javascript
theme: {
  extend: {
    colors: { ... },      // Warna custom
    fontFamily: { ... },  // Font custom
    animation: { ... }    // Animasi custom
  }
}
```

#### `postcss.config.js`
**Tujuan:** PostCSS plugins (untuk Tailwind)
**Edit kapan:** Tidak perlu

#### `.env.example`
**Tujuan:** Template environment variables
**Edit kapan:** Tambahkan ketika ada env baru
```
VITE_GOOGLE_MAPS_API_KEY=...
VITE_BACKGROUND_MUSIC_URL=...
```

### public/ Folder

Folder untuk static assets yang tidak perlu di-bundle.

```
public/
├── images/
│   ├── engagement-1.jpg
│   ├── engagement-2.jpg
│   ├── prewedding-1.jpg
│   └── ...
├── music/
│   └── background.mp3
└── favicon.svg
```

**Akses di code:**
```tsx
<img src="/images/photo.jpg" />
<audio src="/music/background.mp3" />
```

### src/components/ Folder

React components yang modular dan reusable.

#### `sections/` Subfolder
Komponen untuk section halaman utama.

**Hero.tsx**
```
Konten: Hero section dengan animasi
Exports: <Hero /> component
Props: Tidak ada (menggunakan data dari constants)
```

**Countdown.tsx**
```
Konten: Countdown timer 
Exports: <Countdown /> component
Hooks: useCountdown
```

**Couple.tsx**
```
Konten: Profil pengantin dengan foto
Exports: <Couple /> component
Data: Dari WEDDING_DATA constant
```

**EventDetails.tsx**
```
Konten: Jadwal acara & lokasi
Exports: <EventDetails /> component
Data: Dari WEDDING_DATA constant
External: Google Maps embed
```

**Gallery.tsx**
```
Konten: Galeri foto dengan filter & lightbox
Exports: <Gallery /> component
State: selectedImage, filter
Data: Dari gallery.ts
```

**RSVP.tsx**
```
Konten: Form konfirmasi kehadiran
Exports: <RSVP /> component
State: formData, submitted, isLoading
Features: Form validation, success state
```

#### Root Components

**Header.tsx**
```
Konten: Navigation bar (fixed position)
Features: 
  - Desktop horizontal menu
  - Mobile hamburger menu
  - Smooth scroll navigation
External: react-scroll
```

**Footer.tsx**
```
Konten: Footer dengan links & social media
Features:
  - Navigation links
  - Social media icons
  - Copyright info
```

**LocationMap.tsx**
```
Konten: Google Maps embed + lokasi info
Features:
  - Interactive Google Maps
  - Location details
  - Contact information
External: Google Maps Embed API
```

**AudioPlayer.tsx**
```
Konten: Background music player
Features:
  - Play/Pause
  - Volume control
  - Mute button
  - Fixed position di bottom-right
State: isPlaying, isMuted, volume
```

### src/hooks/ Folder

Custom React hooks untuk logic reusable.

**useCountdown.ts**
```typescript
Purpose: Calculate countdown to wedding date
Returns: { days, hours, minutes, seconds }
Usage: useCountdown(weddingDate)
Internal: setInterval setiap 1 detik
```

### src/utils/ Folder

Utility functions dan constants.

**constants.ts**
```typescript
WEDDING_DATA {
  weddingDate
  bride { name, age, bio, ... }
  groom { name, age, bio, ... }
  location { name, address, lat, lng, ... }
  schedule { akad, reception }
}

COLORS {
  primary, secondary, accent, light, dark
}

ANIMATION_DURATION = 300
```

**helpers.ts**
```typescript
- formatDateIndonesian()
- formatTimeIndonesian()
- scrollToSection()
- copyToClipboard()
- shareViaWhatsApp()
- isValidEmail()
- isValidPhoneIndonesian()
- getDaysUntilWedding()
- formatCurrencyIDR()
- getInstagramProfileUrl()
- debounce()
- isMobileDevice()
- getRandomElement()
```

### src/data/ Folder

Data files untuk content dinamis.

**gallery.ts**
```typescript
GALLERY_IMAGES = [
  {
    id: number
    url: string
    alt: string
    category: 'engagement' | 'prewedding' | 'lovestory'
  },
  ...
]
```

### src/types/ Folder

TypeScript type definitions untuk type safety.

```typescript
Person              // Bride/Groom profile
Location            // Event location
EventSchedule       // Single event
Schedule            // Akad + Reception
WeddingData         // Main wedding data
GalleryImage        // Gallery image
CountdownTime       // Countdown values
RSVPFormData        // RSVP form data
// ... lebih banyak
```

### src/App.tsx

Main application component yang:
1. Initialize AOS animations
2. Import semua section components
3. Render header + sections + footer + audio player
4. Handle layout dan routing

### src/index.css

Global styles:
- Tailwind directives (@tailwind base, components, utilities)
- Google Fonts imports
- Reset styles
- Scrollbar styling
- Custom animations

## 🔄 Data Flow

```
constants.ts (WEDDING_DATA)
    ↓
Hero.tsx (displays weddingDate)
Countdown.tsx (uses weddingDate)
Couple.tsx (uses bride, groom)
EventDetails.tsx (uses location, schedule)
Gallery.tsx (uses GALLERY_IMAGES)
RSVP.tsx (submits form data)
```

## 📊 Component Hierarchy

```
App.tsx
├── Header.tsx
├── main
│   ├── Hero.tsx
│   ├── Countdown.tsx
│   ├── Couple.tsx
│   ├── EventDetails.tsx
│   ├── LocationMap.tsx
│   ├── Gallery.tsx
│   └── RSVP.tsx
├── Footer.tsx
└── AudioPlayer.tsx
```

## 🎯 Which File to Edit?

| Tujuan | File |
|--------|------|
| Ubah data pengantin | `src/utils/constants.ts` |
| Ubah warna tema | `tailwind.config.js` |
| Tambah foto galeri | `src/data/gallery.ts` |
| Ubah musik background | `src/components/AudioPlayer.tsx` |
| Ubah Google Maps | `src/components/LocationMap.tsx` |
| Ubah form RSVP | `src/components/sections/RSVP.tsx` |
| Ubah animasi | `src/index.css` |
| Tambah section baru | `src/components/sections/NewSection.tsx` |
| Tambah helper function | `src/utils/helpers.ts` |
| Ubah type definitions | `src/types/index.ts` |

## 📦 Import Conventions

```typescript
// Components
import { Hero } from './components/sections/Hero';
import { Header } from './components/Header';

// Hooks
import { useCountdown } from './hooks/useCountdown';

// Utils
import { WEDDING_DATA } from './utils/constants';
import { formatDateIndonesian } from './utils/helpers';

// Data
import { GALLERY_IMAGES } from './data/gallery';

// Types
import type { WeddingData, GalleryImage } from './types';

// External
import { FaChevronDown } from 'react-icons/fa';
import AOS from 'aos';
```

## 🚀 Build Output

Ketika `npm run build`, output akan:

```
dist/
├── index.html          # Minified HTML
├── assets/
│   ├── index-xxx.js    # Bundled JS (minified)
│   └── index-xxx.css   # Bundled CSS (minified)
└── favicon.svg         # Static assets
```

Siap di-deploy ke hosting!

---

**Happy Coding! 💻**
