# 📚 Documentation Index

Panduan lengkap untuk semua aspek website undangan pernikahan.

## 🎯 Mulai Dari Sini

Jika Anda baru pertama kali, ikuti urutan ini:

1. **[QUICK_START.md](QUICK_START.md)** (5 min) ← **START HERE**
   - Overview project
   - Setup dalam 5 menit
   - Quick customization tips

2. **[INSTALLATION.md](INSTALLATION.md)** (15 min)
   - Instalasi lengkap
   - Dependencies
   - Local development

3. **[CUSTOMIZATION.md](CUSTOMIZATION.md)** (30 min)
   - Mengubah data pengantin
   - Mengubah warna & tema
   - Menambah foto galeri
   - Custom styling

4. **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** (20 min)
   - Folder structure
   - File descriptions
   - Component hierarchy

5. **[DEPLOYMENT.md](DEPLOYMENT.md)** (30 min)
   - Build production
   - Deploy ke Vercel/Netlify
   - Domain setup
   - Troubleshooting

## 📖 Dokumentasi Lengkap

### 🚀 Mulai Development
- **[QUICK_START.md](QUICK_START.md)** - Quick reference (5 min read)
- **[INSTALLATION.md](INSTALLATION.md)** - Setup & install (15 min read)
- **[README.md](README.md)** - Full overview (20 min read)

### 🎨 Customization
- **[CUSTOMIZATION.md](CUSTOMIZATION.md)** - How to customize (40 min read)
  - Data pengantin
  - Warna & tema
  - Galeri foto
  - Musik background
  - Google Maps
  - Custom fonts
  - Custom animations

### 📁 Architecture
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - File structure (20 min read)
  - Folder breakdown
  - Component descriptions
  - Data flow
  - Import conventions

### 🌐 Deployment
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deployment guide (30 min read)
  - Pre-deployment checklist
  - Vercel (recommended)
  - Netlify
  - GitHub Pages
  - Traditional hosting
  - Domain setup
  - Post-deployment

## 🎓 Learn by Task

### "Saya ingin..."

**...mulai dari awal**
→ [QUICK_START.md](QUICK_START.md)

**...install & setup project**
→ [INSTALLATION.md](INSTALLATION.md)

**...mengubah data pengantin**
→ [CUSTOMIZATION.md - Section A.1](CUSTOMIZATION.md)

**...mengubah warna/tema**
→ [CUSTOMIZATION.md - Section A.2](CUSTOMIZATION.md)

**...menambah foto ke galeri**
→ [CUSTOMIZATION.md - Section A.3](CUSTOMIZATION.md)

**...mengubah musik background**
→ [CUSTOMIZATION.md - Section A.4](CUSTOMIZATION.md)

**...memahami struktur folder**
→ [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

**...menambah section baru**
→ [PROJECT_STRUCTURE.md - Section B.1](PROJECT_STRUCTURE.md)

**...customize animasi**
→ [CUSTOMIZATION.md - Section B.2](CUSTOMIZATION.md)

**...integrate RSVP form**
→ [CUSTOMIZATION.md - Section C.1](CUSTOMIZATION.md)

**...deploy website**
→ [DEPLOYMENT.md](DEPLOYMENT.md)

**...setup custom domain**
→ [DEPLOYMENT.md - Section Domain Setup](DEPLOYMENT.md)

**...integrate analytics**
→ [DEPLOYMENT.md - Section Analytics Setup](DEPLOYMENT.md)

**...troubleshoot error**
→ [INSTALLATION.md - Troubleshooting](INSTALLATION.md)

## 🗺️ Documentation Map

```
Root Documentation
├── README.md
│   ├── Features overview
│   ├── Tech stack
│   ├── Installation
│   ├── Customization
│   └── Support
│
├── QUICK_START.md
│   ├── What's built
│   ├── 5-minute setup
│   ├── File checklist
│   ├── Next steps
│   └── Pro tips
│
├── INSTALLATION.md
│   ├── Prerequisites
│   ├── Step-by-step install
│   ├── Configuration
│   ├── Build & preview
│   └── Troubleshooting
│
├── CUSTOMIZATION.md
│   ├── Priority checklist
│   ├── Data customization
│   ├── Styling & colors
│   ├── Gallery & media
│   ├── Advanced customization
│   ├── Backend integration
│   └── Examples
│
├── PROJECT_STRUCTURE.md
│   ├── Folder tree
│   ├── File descriptions
│   ├── Component details
│   ├── Data flow
│   ├── Component hierarchy
│   ├── Import conventions
│   └── Output structure
│
└── DEPLOYMENT.md
    ├── Pre-deployment checklist
    ├── Vercel setup
    ├── Netlify setup
    ├── GitHub Pages setup
    ├── Traditional hosting
    ├── Domain configuration
    ├── Analytics setup
    ├── Monitoring & optimization
    ├── Security
    └── Troubleshooting
```

## 📊 Quick Reference

### Essential Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview build locally
npm run preview

# Check code quality
npm run lint
```

### Key Files to Edit

| Task | File |
|------|------|
| Change couple names | `src/utils/constants.ts` |
| Change colors | `tailwind.config.js` |
| Add gallery photos | `src/data/gallery.ts` |
| Change music | `src/components/AudioPlayer.tsx` |
| Modify RSVP form | `src/components/sections/RSVP.tsx` |
| Update Google Maps | `src/components/LocationMap.tsx` |
| Add helper functions | `src/utils/helpers.ts` |
| Custom animations | `src/index.css` |

### Color Palette Quick Copy

**Default (Gold)**
```
Primary: #D4A574
Secondary: #FFF5F0
Accent: #8B6B47
Light: #FFFBF7
Dark: #2D2D2D
```

**Rose Gold**
```
Primary: #B76E79
Secondary: #FFE4E8
Accent: #8B5A5A
Light: #FFF8F9
Dark: #2D2D2D
```

**Soft Blush**
```
Primary: #E8B4C8
Secondary: #FFF0F5
Accent: #C97C8A
Light: #FFFBFD
Dark: #2D2D2D
```

## 🆘 Help & Support

### Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| npm install fails | `npm cache clean --force` |
| Tailwind not working | `npm run dev` + Ctrl+Shift+R refresh |
| Maps blank | Check API key validity |
| Audio silent | Check URL & browser autoplay policy |
| Build fails | Check Node version (v18+) |

→ More: [INSTALLATION.md - Troubleshooting](INSTALLATION.md#-troubleshooting)

### External Resources

**React**
- [React Docs](https://react.dev)
- [React Hooks](https://react.dev/reference/react/hooks)

**Styling**
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Tailwind UI](https://tailwindui.com)
- [Tailwind Components](https://headlessui.com)

**TypeScript**
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

**Tools**
- [Vite Docs](https://vitejs.dev/guide/)
- [npm Registry](https://www.npmjs.com/)
- [Color Picker](https://htmlcolorcodes.com/)

## 📱 Deployment Comparison

| Platform | Cost | Setup | Performance | Recommendation |
|----------|------|-------|-------------|-----------------|
| **Vercel** | FREE | 2 min | ⭐⭐⭐⭐⭐ | ✅ Best for beginners |
| **Netlify** | FREE | 3 min | ⭐⭐⭐⭐⭐ | ✅ Great alternative |
| **GitHub Pages** | FREE | 5 min | ⭐⭐⭐⭐ | ✅ If on GitHub |
| **Firebase** | FREE | 5 min | ⭐⭐⭐⭐⭐ | ✅ For Google users |
| **Traditional** | $$ | 10 min | ⭐⭐⭐ | For custom needs |

→ More: [DEPLOYMENT.md](DEPLOYMENT.md)

## 📈 Project Stats

| Metric | Value |
|--------|-------|
| **Components** | 11 |
| **Custom Hooks** | 1 |
| **Helper Functions** | 11+ |
| **TypeScript Types** | 10+ |
| **Config Files** | 5 |
| **Documentation Files** | 6 |
| **Total Lines of Code** | 3000+ |
| **Production Bundle Size** | ~100KB (gzipped) |
| **Lighthouse Score** | 90+ |
| **Mobile Friendliness** | 100% ✓ |

## 🎯 Learning Path (if new to React/Web)

1. **Start here:** [QUICK_START.md](QUICK_START.md)
2. **Install:** [INSTALLATION.md](INSTALLATION.md)
3. **Customize:** [CUSTOMIZATION.md](CUSTOMIZATION.md) - Section A only (easy tasks)
4. **Structure:** [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)
5. **Deploy:** [DEPLOYMENT.md](DEPLOYMENT.md)
6. **Learn React:** [React Docs](https://react.dev) (optional, if interested)

## 🎓 FAQ

**Q: Berapa lama setup?**
A: 15-30 menit untuk setup lengkap. 5 menit jika hanya customize data.

**Q: Apakah bisa customize lebih lanjut?**
A: Ya! [CUSTOMIZATION.md](CUSTOMIZATION.md) memiliki guide lengkap.

**Q: Berapa cost untuk deploy?**
A: GRATIS menggunakan Vercel, Netlify, atau GitHub Pages.

**Q: Apakah perlu coding experience?**
A: Tidak! Guide kami sangat beginner-friendly.

**Q: Bisa pakai domain sendiri?**
A: Ya! [DEPLOYMENT.md - Domain Setup](DEPLOYMENT.md)

**Q: Bagaimana jika ada error?**
A: Cek [INSTALLATION.md - Troubleshooting](INSTALLATION.md#-troubleshooting)

## 📞 Contact & Support

- **GitHub Issues:** Report bugs atau feature requests
- **Stack Overflow:** Search `react` + `tailwindcss` + `vite`
- **Community:** r/reactjs, r/webdev

## 🎉 You're Ready!

Sekarang Anda siap untuk:
1. ✅ Mengustomize website
2. ✅ Mengembangkan features baru
3. ✅ Deploy ke production
4. ✅ Berbagi dengan tamu

**Start dengan:** [QUICK_START.md](QUICK_START.md)

---

**Last Updated:** February 2026  
**Total Documentation:** 3000+ lines  
**Reading Time:** 2-3 hours total  
**Difficulty Level:** Beginner-friendly ✓

**Happy Wedding! 💍✨**
