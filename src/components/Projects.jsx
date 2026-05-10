import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import {
  SiFlutter,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiJavascript,
  SiFirebase,
  SiReact,
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";

const projects = [
  {
    title: "Aplikasi Sistem Akademik",
    desc: "Aplikasi mobile mahasiswa berbasis Flutter dengan fitur KRS digital, absensi QR Code, jadwal adaptif, dan integrasi Firebase + Laravel API.",
    tags: [
      { label: "Flutter",  icon: <SiFlutter />,  color: "text-sky-400"    },
      { label: "Laravel",  icon: <SiLaravel />,  color: "text-red-400"    },
      { label: "Firebase", icon: <SiFirebase />, color: "text-yellow-400" },
      { label: "MySQL",    icon: <SiMysql />,    color: "text-orange-300" },
    ],
    github: "https://github.com/Vinss-Store/Aplikasi-Sistem-Akademik",
    category: "Mobile App",
    gradient: "from-sky-500/20 to-blue-600/20",
    border: "border-sky-500/30",
    badge: "bg-sky-400/10 text-sky-400 border-sky-400/30",
  },
  {
    title: "Aplikasi Sistem Akademik Dosen",
    desc: "Aplikasi Flutter untuk dosen — manajemen jadwal, input nilai, konfirmasi KRS, absensi mahasiswa, dan pengumuman push notification.",
    tags: [
      { label: "Flutter", icon: <SiFlutter />, color: "text-sky-400"  },
      { label: "Laravel", icon: <SiLaravel />, color: "text-red-400"  },
      { label: "React",   icon: <SiReact />,   color: "text-cyan-400" },
      { label: "MySQL",   icon: <SiMysql />,   color: "text-orange-300" },
    ],
    github: "https://github.com/Vinss-Store/Aplikasi-Sistem-Akademik-Dosen",
    category: "Mobile App",
    gradient: "from-cyan-500/20 to-teal-600/20",
    border: "border-cyan-500/30",
    badge: "bg-cyan-400/10 text-cyan-400 border-cyan-400/30",
  },
  {
    title: "Sistem Akademik API",
    desc: "RESTful API backend sistem akademik dibangun dengan Laravel — autentikasi JWT, manajemen data mahasiswa, dosen, mata kuliah, dan nilai.",
    tags: [
      { label: "Laravel", icon: <SiLaravel />, color: "text-red-400"    },
      { label: "PHP",     icon: <SiPhp />,     color: "text-indigo-400" },
      { label: "MySQL",   icon: <SiMysql />,   color: "text-orange-300" },
    ],
    github: "https://github.com/Vinss-Store/Sistem-Academik-Api",
    category: "Backend",
    gradient: "from-red-500/20 to-orange-600/20",
    border: "border-red-500/30",
    badge: "bg-red-400/10 text-red-400 border-red-400/30",
  },
  {
    title: "Web Akademik Landing Page",
    desc: "Landing page sistem akademik universitas yang modern dan responsive, menampilkan informasi kampus, fitur unggulan, dan portal login.",
    tags: [
      { label: "PHP",  icon: <SiPhp />,  color: "text-indigo-400" },
      { label: "MySQL", icon: <SiMysql />, color: "text-orange-300" },
    ],
    github: "https://github.com/Vinss-Store/Web-Academik",
    category: "Web",
    gradient: "from-indigo-500/20 to-purple-600/20",
    border: "border-indigo-500/30",
    badge: "bg-indigo-400/10 text-indigo-400 border-indigo-400/30",
  },
  {
    title: "Aplikasi SPK SMART",
    desc: "Aplikasi mobile Flutter untuk sistem pendukung keputusan menggunakan metode SMART — input kriteria, bobot, dan alternatif dengan hasil ranking akurat.",
    tags: [
      { label: "Flutter",  icon: <SiFlutter />,  color: "text-sky-400"    },
      { label: "Firebase", icon: <SiFirebase />, color: "text-yellow-400" },
    ],
    github: "https://github.com/Vinss-Store/Aplikasi-Spk",
    category: "Mobile App",
    gradient: "from-yellow-500/20 to-amber-600/20",
    border: "border-yellow-500/30",
    badge: "bg-yellow-400/10 text-yellow-400 border-yellow-400/30",
  },
  {
    title: "ShoesStore — E-Commerce",
    desc: "Aplikasi e-commerce toko sepatu berbasis PHP dengan panel admin lengkap — katalog produk, keranjang belanja, checkout, dan laporan penjualan.",
    tags: [
      { label: "PHP",   icon: <SiPhp />,   color: "text-indigo-400" },
      { label: "MySQL", icon: <SiMysql />, color: "text-orange-300" },
    ],
    github: "https://github.com/Vinss-Store/Penjualan-Sepatu",
    category: "Web",
    gradient: "from-purple-500/20 to-pink-600/20",
    border: "border-purple-500/30",
    badge: "bg-purple-400/10 text-purple-400 border-purple-400/30",
  },
  {
    title: "Jemuran Otomatis",
    desc: "Proyek IoT jemuran otomatis yang dapat mendeteksi cuaca dan menarik jemuran secara otomatis saat hujan menggunakan sensor dan mikrokontroler.",
    tags: [
      { label: "IoT", icon: "🔌", color: "text-green-400" },
    ],
    github: "https://github.com/Vinss-Store/Jemuran-Otomatis",
    category: "IoT",
    gradient: "from-green-500/20 to-emerald-600/20",
    border: "border-green-500/30",
    badge: "bg-green-400/10 text-green-400 border-green-400/30",
  },
  {
    title: "BaseVinssBotz V2",
    desc: "WhatsApp bot multifitur berbasis Node.js — downloader YouTube/TikTok/IG, AI chat, game interaktif, berita, fitur islami, dan manajemen grup.",
    tags: [
      { label: "Node.js",    icon: <FaNodeJs />,      color: "text-green-400"  },
      { label: "JavaScript", icon: <SiJavascript />,  color: "text-yellow-400" },
    ],
    github: "https://github.com/Vinss-Store/BaseVinssBotz-V2",
    category: "Bot",
    gradient: "from-green-500/20 to-teal-600/20",
    border: "border-green-500/30",
    badge: "bg-green-400/10 text-green-400 border-green-400/30",
  },
];

const categoryColors = {
  "Mobile App": "bg-sky-400/10 text-sky-400",
  "Backend":    "bg-red-400/10 text-red-400",
  "Web":        "bg-indigo-400/10 text-indigo-400",
  "IoT":        "bg-green-400/10 text-green-400",
  "Bot":        "bg-yellow-400/10 text-yellow-400",
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            My Work
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            <span className="text-white">Featured </span>
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto leading-7">
            Kumpulan proyek yang telah saya bangun — dari aplikasi mobile, web,
            backend API, hingga bot dan IoT.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className={`
                group relative
                bg-slate-900/60 backdrop-blur-sm
                border ${project.border}
                rounded-3xl p-6
                flex flex-col
                overflow-hidden
              `}
            >
              {/* Gradient overlay top */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none`} />

              {/* Top row */}
              <div className="relative flex items-start justify-between mb-4">
                {/* Category badge */}
                <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${project.badge}`}>
                  {project.category}
                </span>

                {/* GitHub link */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-700 text-gray-400 hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300"
                >
                  <FaGithub className="text-base" />
                </a>
              </div>

              {/* Title */}
              <h3 className="relative text-lg font-bold text-white mb-3 leading-snug group-hover:text-cyan-300 transition-colors duration-300">
                {project.title}
              </h3>

              {/* Description */}
              <p className="relative text-gray-400 text-sm leading-7 mb-6 flex-1">
                {project.desc}
              </p>

              {/* Tech tags */}
              <div className="relative flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700 text-gray-300 text-xs px-3 py-1.5 rounded-full"
                  >
                    <span className={`text-sm ${tag.color}`}>{tag.icon}</span>
                    {tag.label}
                  </span>
                ))}
              </div>

              {/* Bottom link */}
              <div className="relative mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-gray-500 hover:text-cyan-400 transition-colors duration-200"
                >
                  <FaExternalLinkAlt className="text-[10px]" />
                  View on GitHub
                </a>
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/40" />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400/40" />
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400/40" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/Vinss-Store"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-cyan-400/60 text-cyan-400 px-8 py-3 rounded-2xl font-semibold hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all duration-300"
          >
            <FaGithub />
            View All on GitHub
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
