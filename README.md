# Sai Ganesh PG — Website

A complete **React + TypeScript** website for **Sai Ganesh PG For Gents**, Garudacharpalya, Bengaluru.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed → [Download here](https://nodejs.org)
- Git installed → [Download here](https://git-scm.com)

### Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server (opens at http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
sai-ganesh-pg/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx / Navbar.css       ← Top navigation bar
│   │   │   └── Footer.tsx / Footer.css       ← Site footer
│   │   └── sections/
│   │       ├── Hero.tsx / Hero.css           ← Landing hero with stats
│   │       ├── Rooms.tsx / Rooms.css         ← Room pricing cards
│   │       ├── Amenities.tsx / Amenities.css ← Facilities + parking banner
│   │       ├── Gallery.tsx / Gallery.css     ← Photo gallery with filter + lightbox
│   │       ├── Testimonials.tsx/.css         ← Resident reviews
│   │       ├── Location.tsx / Location.css   ← Google Maps + nearby places
│   │       └── Contact.tsx / Contact.css     ← Contact cards + WhatsApp CTA
│   ├── data/
│   │   └── pgData.ts          ← ⭐ ALL editable content lives here
│   ├── pages/
│   │   └── HomePage.tsx       ← Assembles all sections
│   ├── styles/
│   │   └── global.css         ← CSS variables, fonts, base styles
│   ├── types/
│   │   └── index.ts           ← TypeScript type definitions
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
└── package.json
```

---

## ✏️ How to Update Content

All content is in **`src/data/pgData.ts`** — no coding needed for updates:

| What to change | Array/Object in pgData.ts |
|---|---|
| Room types & pricing | `ROOM_PLANS` |
| Amenities list | `AMENITIES` |
| Gallery photos | `GALLERY_PHOTOS` (swap image URLs) |
| Testimonials/reviews | `TESTIMONIALS` |
| Phone, email, address | `CONTACT_INFO` |
| Nearby landmarks | `NEARBY` |

### Adding Your Own Photos

Replace the Unsplash placeholder URLs in `GALLERY_PHOTOS`:

```ts
// Option A: Place images in /public/images/ folder
{ src: '/images/room1.jpg', alt: 'Room 1', category: 'room' }

// Option B: Use any hosted image URL
{ src: 'https://yourdomain.com/photo.jpg', alt: 'Room', category: 'room' }
```

### Change Phone Numbers

In `src/data/pgData.ts`, update `CONTACT_INFO.phone`.
Also update the WhatsApp number in `src/components/sections/Contact.tsx` (the `wa.me/91XXXXXXXXXX` link).

### Change Colors / Fonts

Edit `src/styles/global.css`:
```css
:root {
  --color-saffron: #e07b2a;   /* Main brand color */
  --color-brown:   #3d1f0d;   /* Dark accent */
  --color-cream:   #fdf8f0;   /* Background tint */
}
```

---

## 🗺️ Google Maps Fix

The map uses **no API key** — it embeds using latitude/longitude coordinates directly:
```
https://maps.google.com/maps?q=12.9893176,77.6989194&z=16&output=embed
```
This works out-of-the-box everywhere without any Google Cloud setup.

---

## 📤 Pushing to GitHub (Step-by-Step)

### Step 1 — Create a GitHub account
Go to [github.com](https://github.com) and sign up if you haven't.

### Step 2 — Create a new repository
1. Click the **+** icon (top right) → **New repository**
2. Name it: `sai-ganesh-pg`
3. Keep it **Public** or **Private**
4. **Do NOT** check "Add README" (we already have one)
5. Click **Create repository**

### Step 3 — Push code from your computer

Open your terminal / command prompt inside the project folder:

```bash
# Initialize git (only first time)
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit - Sai Ganesh PG website"

# Connect to your GitHub repo (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/sai-ganesh-pg.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4 — For future updates

```bash
git add .
git commit -m "Updated room prices"
git push
```

---

## 🌐 Free Hosting Options

### Option A — Netlify (Easiest, Free)
1. Go to [netlify.com](https://netlify.com) → Sign up
2. Click **Add new site** → **Import from Git**
3. Connect GitHub → Select `sai-ganesh-pg` repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click **Deploy** — your site is live in 2 minutes!

### Option B — Vercel (Also Free)
```bash
npm install -g vercel
vercel --prod
```

### Option C — GitHub Pages
```bash
npm install -D gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

Your website will be at: `https://YOUR_USERNAME.github.io/sai-ganesh-pg`

---

## 📞 Quick Reference — Things to Update Before Going Live

- [ ] Phone numbers in `CONTACT_INFO.phone`
- [ ] WhatsApp number in `Contact.tsx` (wa.me link)
- [ ] Email in `CONTACT_INFO.email`
- [ ] Replace placeholder gallery photos with real photos
- [ ] Update room prices if needed
- [ ] Update testimonials with real resident names/reviews

