# 🚀 Deployment Guide

Panduan lengkap untuk deploy website ke production.

## 📋 Pre-Deployment Checklist

Sebelum deploy, pastikan:

### Content & Data
- [ ] Wedding date benar
- [ ] Nama pengantin benar
- [ ] Lokasi venue benar
- [ ] Jadwal acara benar
- [ ] Semua foto sudah terupload
- [ ] Musik background sudah terupload
- [ ] Link Instagram/social media benar

### Technical
- [ ] `npm install` berhasil
- [ ] `npm run dev` berjalan normal
- [ ] `npm run build` tidak ada error
- [ ] `npm run preview` tampilan bagus
- [ ] Tidak ada console errors
- [ ] All images load correctly
- [ ] Audio/music plays
- [ ] Forms submit properly
- [ ] Mobile responsive OK
- [ ] Google Maps muncul

### Performance
- [ ] Images optimized (<200KB each)
- [ ] No large dependencies
- [ ] Build size < 500KB gzipped
- [ ] Load time < 3 seconds

### SEO & Meta
- [ ] Title & description updated
- [ ] Favicon configured
- [ ] Open Graph tags set
- [ ] Meta description lengkap

## 🌐 Platform Deployment

### Option 1: Vercel (⭐ Recommended)

**Pros:**
- FREE untuk public projects
- Auto-deploy dari Git
- Fast CDN
- Zero config
- Built-in analytics

**Setup:**

1. **Create Account**
   - Buka [vercel.com](https://vercel.com)
   - Sign up dengan GitHub
   - Authorize Vercel

2. **Connect Repository**
   - Click "Import Project"
   - Select repository
   - Vercel detect Vite automatically

3. **Configure**
   - Project name: `wedding-site`
   - Framework: Vite
   - Build command: `npm run build` (default)
   - Output directory: `dist` (default)

4. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes
   - Live at `https://wedding-site.vercel.app`

5. **Custom Domain** (Optional)
   - Go to Settings → Domains
   - Add custom domain
   - Update DNS records
   - Update og:url di index.html

**Auto-Redeploy:**
- Push ke main branch
- Vercel automatically rebuild & deploy
- No manual action needed!

### Option 2: Netlify

**Pros:**
- FREE tier generous
- Great UI
- Form handling built-in
- Easy SSL

**Setup:**

1. **Connect GitHub**
   - [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Authorize & select repo

2. **Configure Build**
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Deploy**
   - Click "Deploy site"
   - Generated URL: `wedding-site-xxx.netlify.app`

4. **Custom Domain**
   - Settings → Domain management
   - Add custom domain
   - Setup DNS

**RSVP Form Integration:**
```html
<form name="rsvp" netlify>
  <input type="text" name="name" />
  <input type="email" name="email" />
  <button type="submit">Submit</button>
</form>
```

### Option 3: GitHub Pages (FREE)

**Pros:**
- Completely FREE
- GitHub integrated
- Auto-deploy via Actions

**Setup:**

1. **Create Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/wedding-site.git
   git push -u origin main
   ```

2. **Setup GitHub Actions**
   - Create `.github/workflows/deploy.yml`

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

3. **Enable Pages**
   - Settings → Pages
   - Source: Deploy from branch → gh-pages
   - Branch: gh-pages
   - Directory: root
   - Save

4. **Access**
   - URL: `https://username.github.io/wedding-site`

### Option 4: Firebase Hosting

**Pros:**
- Generous FREE tier
- Fast CDN
- Google integration
- Real-time database option

**Setup:**

```bash
# 1. Install Firebase CLI
npm install -g firebase-tools

# 2. Login
firebase login

# 3. Initialize
firebase init hosting

# 4. Deploy
npm run build
firebase deploy
```

### Option 5: Traditional Hosting

Jika menggunakan hosting tradisional (cPanel, Plesk, dll):

```bash
# 1. Build
npm run build

# 2. Upload dist/ folder via FTP/SSH
# Destination: public_html/ atau www/

# 3. Setup .htaccess (untuk SPA routing)
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# 4. Test di browser
```

## 🌍 Domain Setup

### Domain Registration
- [Namecheap](https://namecheap.com)
- [GoDaddy](https://godaddy.com)
- [Google Domains](https://domains.google.com)
- [Niagahoster](https://niagahoster.co.id) (Indonesia)

### DNS Configuration

#### For Vercel
```
CNAME: www → cname.vercel-dns.com
A: @ → 76.76.19.165
```

#### For Netlify
```
CNAME: www → your-site.netlify.app
A: @ → 75.2.60.5
```

**Update di domain panel:**
1. Login ke registrar
2. Manage DNS
3. Add/Update records
4. Wait 24-48 hours untuk propagate

### SSL/HTTPS
- Vercel: Automatic via Let's Encrypt
- Netlify: Automatic via Let's Encrypt
- GitHub Pages: Automatic
- Traditional: via cPanel/Certbot

## 📊 Post-Deployment

### Monitoring

**1. Performance**
```bash
# Check build size
npm run build
# Look at dist/ folder size
```

**2. Testing**
- [ ] Visit live URL
- [ ] Test all sections (scroll)
- [ ] Try countdown timer
- [ ] View gallery (mobile & desktop)
- [ ] Submit RSVP form
- [ ] Test audio player
- [ ] Verify Google Maps
- [ ] Check mobile responsiveness

**3. Analytics**
- Setup Google Analytics
- Add Vercel Analytics
- Monitor traffic

### Optimization

**1. Image Optimization**
- Compress images before upload
- Use WebP format when possible
- Lazy load images

**2. Caching**
- Vercel handles caching automatically
- Set cache headers in headers config

**3. Performance Monitoring**
- Use Lighthouse (Chrome DevTools)
- Run Page Speed Insights
- Target: >90 score

## 🔧 Environment Variables

### Setup di Production

**Vercel:**
1. Go to Settings → Environment Variables
2. Add:
   ```
   VITE_GOOGLE_MAPS_API_KEY=your_key_here
   ```
3. Redeploy

**Netlify:**
1. Go to Settings → Build & Deploy → Environment
2. Add variables
3. Redeploy

**GitHub Pages:**
1. Add secrets to repository
2. Use in GitHub Actions workflow
3. Manually set in build script

## 🆘 Troubleshooting Deployment

### Build Fails

**npm install error:**
```bash
npm cache clean --force
rm package-lock.json node_modules
npm install
```

**Tailwind not working:**
- Ensure tailwind.config.js in root
- Check postcss.config.js exists
- Clear cache: `rm -rf node_modules`

### Site Loads Blank

**Check console errors:**
- Open DevTools (F12)
- Check Console tab
- Look for file path errors

**Common causes:**
- Wrong base URL (if using subdirectory)
- Missing environment variables
- API key issues

**Fix:**
```javascript
// vite.config.ts
export default defineConfig({
  base: process.env.BASE_URL || '/',
})
```

### RSVP Form Doesn't Work

**Check:**
- Form submission endpoint configured
- CORS headers set correctly
- Backend accepting POST requests
- Environment variables set

### Images Not Loading

**Check:**
- Image paths correct
- Using `/images/` (not `./images/`)
- Images in public/ folder
- No special characters in filename

### Google Maps Blank

**Check:**
- API key valid & not restricted
- Billing method enabled
- Maps Embed API enabled
- API key has no quota limits

## 📈 Analytics Setup

### Google Analytics 4

1. Create GA4 property
2. Get Measurement ID
3. Add to index.html:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXX');
</script>
```

### Vercel Analytics
- Automatic untuk Vercel projects
- View di Vercel dashboard
- Free tier included

## 🔐 Security

### Best Practices

1. **API Keys**
   - Never commit keys to GitHub
   - Use .env variables
   - Restrict API key usage

2. **CORS**
   - Only allow your domain
   - Use environment-specific URLs

3. **Form Data**
   - Use HTTPS only
   - Validate on backend
   - Don't store sensitive data

4. **Dependencies**
   - Keep npm packages updated
   - Run `npm audit fix`
   - Check for vulnerabilities

## 📞 Getting Help

### During Deployment

1. Check platform docs
   - [Vercel Docs](https://vercel.com/docs)
   - [Netlify Docs](https://docs.netlify.com)
   - [GitHub Pages Docs](https://pages.github.com)

2. Check project docs
   - [README.md](README.md)
   - [INSTALLATION.md](INSTALLATION.md)
   - [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

3. Common issues
   - Search issue on platform
   - Check Stack Overflow
   - Ask in platform community

## ✅ Launch Checklist

Before sharing link:

- [ ] Website loads fast
- [ ] All content correct
- [ ] Images display properly
- [ ] Links work
- [ ] Forms functional
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Audio plays
- [ ] Maps visible
- [ ] Social links correct
- [ ] SEO meta tags set

## 🎉 You're Live!

Website Anda sekarang live dan siap dibagikan kepada tamu undangan.

**Share link dengan:**
- WhatsApp message
- Facebook/Instagram
- Email
- SMS

---

**Happy Deployment! 🚀**

**Website Anda sekarang live di:** `https://your-domain.com`

Selamat atas pernikahan Anda! 💍✨
