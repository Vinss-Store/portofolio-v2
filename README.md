# 🚀 Vinss Students — Portfolio React

Portfolio pribadi modern berbasis React JS dengan animasi Framer Motion dan styling Tailwind CSS.

---

## 📋 Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Tech Stack](#tech-stack)
- [Struktur Proyek](#struktur-proyek)
- [Komponen](#komponen)
- [Instalasi & Menjalankan](#instalasi--menjalankan)
- [Build Production](#build-production)
- [Sosial Media](#sosial-media)

---

## Tentang Proyek

Website portfolio **Vinss Students** yang menampilkan:

- Profil dan identitas diri
- Daftar skill & tech stack
- Portofolio proyek
- Link sosial media

Dibangun dengan desain dark mode, animasi orbit interaktif, dan fully responsive (mobile friendly).

---

## Tech Stack

| Teknologi | Versi | Kegunaan |
|---|---|---|
| React | ^19.2.5 | UI Framework |
| Vite | ^8.0.10 | Build tool & dev server |
| Tailwind CSS | ^4.3.0 | Utility-first styling |
| Framer Motion | ^12.38.0 | Animasi & transisi |
| React Icons | ^5.6.0 | Icon library |

---

## Struktur Proyek

```
portfolio-react/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png          # Gambar hero section
│   │   ├── profile.png       # Foto profil
│   │   └── ...
│   ├── components/
│   │   ├── Navbar.jsx        # Navigasi atas
│   │   ├── Hero.jsx          # Section utama / landing
│   │   ├── About.jsx         # Section tentang diri
│   │   ├── Skills.jsx        # Section tech stack
│   │   ├── Projects.jsx      # Section portofolio proyek
│   │   └── Footer.jsx        # Footer & sosial media
│   ├── App.jsx               # Root component
│   ├── App.css               # Style App
│   ├── index.css             # Global style + Tailwind
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── README.md
```

---

## Komponen

### `Navbar.jsx`
Navigasi fixed di atas halaman dengan:
- Logo brand **Vinss.**
- Link navigasi: Home, About, Skills, Projects
- Tombol CTA "View Work"
- Hamburger menu untuk mobile
- Efek blur backdrop saat scroll

### `Hero.jsx`
Section landing utama dengan:
- Badge status "Available for work"
- Nama & role dengan gradient text
- Deskripsi singkat
- Tombol CTA: View Projects & About Me
- Orbit animasi dengan 5 icon tech (React, JS, Python, Flutter, PHP)
- Foto profil di tengah orbit dengan efek conic border
- Bar sosial media (GitHub, Instagram, YouTube, WhatsApp, Telegram, TikTok)

### `About.jsx`
Section tentang diri dengan:
- Foto profil dengan animasi orbit, scan line, dan glowing dots
- Teks deskripsi skill dan pengalaman

### `Skills.jsx`
Section tech stack dikelompokkan dalam 3 kategori:
- **Frontend** — React, JavaScript, TypeScript, HTML5, CSS3, Tailwind, Framer Motion
- **Backend & Mobile** — Python, PHP, Node.js, Flutter, MySQL
- **Tools & Design** — Git, Figma

### `Projects.jsx`
Grid kartu proyek dengan:
- 8 proyek ditampilkan
- Badge kategori (Mobile App, Backend, Web, IoT, Bot)
- Tech tags per proyek
- Link ke GitHub repository
- Hover animasi gradient

### `Footer.jsx`
Footer dengan:
- Brand logo
- Link navigasi
- Icon sosial media lengkap
- Copyright

---

## Instalasi & Menjalankan

### Prasyarat
- Node.js >= 18
- npm atau yarn

### Langkah

```bash
# 1. Clone repository
git clone https://github.com/Vinss-Store/portfolio-react.git
cd portfolio-react

# 2. Install dependencies
npm install

# 3. Jalankan dev server
npm run dev
```

Buka browser di `http://localhost:5173`

---

## Build Production

```bash
# Build untuk production
npm run build

# Preview hasil build
npm run preview
```

Output build ada di folder `dist/`.

---

## Sosial Media

| Platform | Link |
|---|---|
| GitHub | [github.com/Vinss-Store](https://github.com/Vinss-Store) |
| Instagram | [instagram.com/vinssstudents](https://www.instagram.com/vinssstudents) |
| YouTube | [youtube.com/@VinssBotz](https://youtube.com/@VinssBotz) |
| WhatsApp | [Channel WhatsApp](https://whatsapp.com/channel/0029VaF4IIt1CYoaRgoOaX2i) |
| Telegram | [t.me/VinssBoyz](https://t.me/VinssBoyz) |
| TikTok | [tiktok.com/vinss_unband](https://tiktok.com/vinss_unband) |

---

> Dibuat dengan ❤️ menggunakan React & Tailwind CSS
