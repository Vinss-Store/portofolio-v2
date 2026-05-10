<div align="center">

# 🚀 Vinss Students — Portfolio v2

<p>
  <img src="https://img.shields.io/badge/React-19.2.5-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-8.0.10-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-12.38.0-FF0055?style=for-the-badge&logo=framer&logoColor=white" />
</p>

<p>
  <img src="https://img.shields.io/badge/Status-Active-22d3ee?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Mobile-Friendly-orange?style=for-the-badge&logo=android&logoColor=white" />
</p>

> Portfolio website modern dengan animasi premium, dark mode, dan fully responsive.

**[🌐 Live Demo](https://github.com/Vinss-Store/portofolio-v2)** · **[📂 Repository](https://github.com/Vinss-Store/portofolio-v2)**

</div>

---

## ✨ Fitur

- 🎨 **Dark Mode** — Desain gelap elegan dengan aksen cyan & blue gradient
- 🌀 **Orbit Animation** — Icon tech berputar mengelilingi foto profil
- 📱 **Mobile Friendly** — Fully responsive di semua ukuran layar
- ⚡ **Smooth Animations** — Powered by Framer Motion
- 🔗 **Sosial Media** — GitHub, Instagram, YouTube, WhatsApp, Telegram, TikTok
- 🗂️ **Multi Section** — Hero, About, Skills, Projects, Footer

---

## 🛠️ Tech Stack

```
React 19        →  UI Framework
Vite 8          →  Build Tool & Dev Server
Tailwind CSS 4  →  Utility-first Styling
Framer Motion   →  Animasi & Transisi
React Icons     →  Icon Library
```

---

## 📁 Struktur Proyek

```
portofolio-v2/
├── 📂 public/
│   ├── favicon.svg
│   └── icons.svg
├── 📂 src/
│   ├── 📂 assets/
│   │   ├── hero.png          # Gambar hero section
│   │   ├── profile.png       # Foto profil
│   │   └── react.svg
│   ├── 📂 components/
│   │   ├── Navbar.jsx        # Navigasi + hamburger mobile
│   │   ├── Hero.jsx          # Landing + orbit animation
│   │   ├── About.jsx         # Tentang diri + foto animasi
│   │   ├── Skills.jsx        # Tech stack cards
│   │   ├── Projects.jsx      # Grid portofolio proyek
│   │   └── Footer.jsx        # Footer + sosial media
│   ├── App.jsx
│   ├── index.css             # Global style + Tailwind
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 📦 Instalasi

### Prasyarat

- **Node.js** >= 18.x
- **npm** >= 9.x

### Clone & Install

```bash
# Clone repository
git clone https://github.com/Vinss-Store/portofolio-v2.git

# Masuk ke folder
cd portofolio-v2

# Install dependencies
npm install
```

### Jalankan Dev Server

```bash
npm run dev
```

Buka **http://localhost:5173** di browser.

---

## 🚀 Build & Deploy

```bash
# Build untuk production
npm run build

# Preview hasil build secara lokal
npm run preview
```

Output tersimpan di folder `dist/` — siap di-deploy ke Vercel, Netlify, atau hosting manapun.

### Deploy ke Vercel (Rekomendasi)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

---

## 🧩 Komponen

<details>
<summary><b>Navbar.jsx</b></summary>

- Logo brand **Vinss.**
- Link navigasi: Home, About, Skills, Projects
- Tombol CTA "View Work"
- Hamburger menu animasi untuk mobile
- Backdrop blur saat scroll

</details>

<details>
<summary><b>Hero.jsx</b></summary>

- Badge "Available for work" dengan pulse animation
- Nama & role dengan gradient text
- Orbit animasi 5 icon tech (React, JS, Python, Flutter, PHP)
- Foto profil di tengah orbit dengan conic spinning border
- Tombol CTA: View Projects & About Me
- Bar sosial media lengkap

</details>

<details>
<summary><b>About.jsx</b></summary>

- Foto profil dengan orbit ring, scan line, dan glowing dots
- Teks deskripsi skill dan pengalaman
- Animasi masuk saat scroll (whileInView)

</details>

<details>
<summary><b>Skills.jsx</b></summary>

3 kategori skill:
- **Frontend** — React, JavaScript, TypeScript, HTML5, CSS3, Tailwind, Framer Motion
- **Backend & Mobile** — Python, PHP, Node.js, Flutter, MySQL
- **Tools & Design** — Git, Figma

</details>

<details>
<summary><b>Projects.jsx</b></summary>

8 proyek dengan kategori:
- 📱 Mobile App — Sistem Akademik, SPK SMART
- 🌐 Web — Landing Page, ShoesStore E-Commerce
- ⚙️ Backend — REST API Laravel
- 🤖 Bot — WhatsApp Bot Node.js
- 🔌 IoT — Jemuran Otomatis

</details>

<details>
<summary><b>Footer.jsx</b></summary>

- Brand logo & deskripsi
- Link navigasi
- Icon sosial media: GitHub, Instagram, YouTube, WhatsApp, Telegram, TikTok
- Copyright

</details>

---

## 🌐 Sosial Media

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-Vinss--Store-181717?style=for-the-badge&logo=github)](https://github.com/Vinss-Store)
[![Instagram](https://img.shields.io/badge/Instagram-vinssstudents-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/vinssstudents)
[![YouTube](https://img.shields.io/badge/YouTube-VinssBotz-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtube.com/@VinssBotz)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://whatsapp.com/channel/0029VaF4IIt1CYoaRgoOaX2i)
[![Telegram](https://img.shields.io/badge/Telegram-VinssBoyz-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/VinssBoyz)
[![TikTok](https://img.shields.io/badge/TikTok-vinss__unband-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://tiktok.com/vinss_unband)

</div>

---

## 📄 License

```
MIT License — bebas digunakan dan dimodifikasi.
```

---

<div align="center">

Dibuat dengan ❤️ oleh **Vinss Students**

</div>
