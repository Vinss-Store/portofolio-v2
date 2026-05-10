import { motion } from "framer-motion";
import { FaReact, FaPython, FaPhp, FaInstagram, FaYoutube, FaWhatsapp, FaTelegram, FaTiktok, FaGithub } from "react-icons/fa";
import { SiJavascript, SiFlutter } from "react-icons/si";
import profileImg from "../assets/profile.png";

/* ── Orbit data ── */
const orbitIcons = [
  { icon: <FaReact className="text-cyan-400" />,        label: "React JS",   angle: 0   },
  { icon: <SiJavascript className="text-yellow-400" />, label: "JavaScript", angle: 72  },
  { icon: <FaPython className="text-blue-400" />,       label: "Python",     angle: 144 },
  { icon: <SiFlutter className="text-sky-400" />,       label: "Flutter",    angle: 216 },
  { icon: <FaPhp className="text-indigo-400" />,        label: "PHP",        angle: 288 },
];



/* ── Floating particle ── */
function Particle({ x, y, size, duration, delay }) {
  return (
    <motion.div
      className="absolute rounded-full bg-cyan-400/50 pointer-events-none"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{ y: [0, -16, 0], opacity: [0.2, 0.7, 0.2] }}
      transition={{ repeat: Infinity, duration, delay, ease: "easeInOut" }}
    />
  );
}

const particles = [
  { x: "8%",  y: "20%", size: 3, duration: 3.2, delay: 0   },
  { x: "90%", y: "15%", size: 2, duration: 2.8, delay: 0.6 },
  { x: "15%", y: "75%", size: 4, duration: 3.8, delay: 1.2 },
  { x: "85%", y: "70%", size: 3, duration: 2.5, delay: 0.3 },
  { x: "50%", y: "5%",  size: 2, duration: 4,   delay: 1.8 },
];

/* ── Orbit radius — responsive ── */
const ORBIT_R_MOBILE = 90;
const ORBIT_R_DESKTOP = 120;

/* ── Responsive OrbitIcon wrapper ── */
function OrbitIconResponsive({ icon, label, angle, orbitR, duration }) {
  const rad = (angle * Math.PI) / 180;
  const x = Math.cos(rad) * orbitR;
  const y = Math.sin(rad) * orbitR;

  return (
    <motion.div
      className="absolute group"
      style={{ left: "50%", top: "50%", x: x - 18, y: y - 18 }}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration, ease: "linear" }}
    >
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration, ease: "linear" }}
        className="w-9 h-9 rounded-xl bg-slate-900/90 border border-slate-700/80 backdrop-blur shadow-lg flex items-center justify-center text-xl hover:scale-125 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300 cursor-default"
      >
        {icon}
      </motion.div>
      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium pointer-events-none">
        {label}
      </span>
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 py-24 sm:py-28 overflow-x-clip">

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Particles */}
      {particles.map((p, i) => <Particle key={i} {...p} />)}

      {/* ── Main grid ── */}
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12 z-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex-1 min-w-0 text-center md:text-left"
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/25 text-cyan-400 text-xs font-semibold px-4 py-2 rounded-full mb-6 tracking-widest uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Available for work
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] mb-4 tracking-tight"
          >
            <span className="text-white block">Hello, I'm</span>
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent block">
              Vinss Students
            </span>
          </motion.h1>

          {/* Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex items-center justify-center md:justify-start gap-2 sm:gap-3 mb-5 flex-wrap"
          >
            <span className="text-base sm:text-lg text-gray-300 font-semibold">Frontend Developer</span>
            <span className="text-slate-600">·</span>
            <span className="text-base sm:text-lg text-gray-500 font-medium">UI Enthusiast</span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="text-gray-400 text-sm sm:text-base leading-7 sm:leading-8 mb-8 max-w-md mx-auto md:mx-0"
          >
            Membangun pengalaman digital yang modern, responsif, dan interaktif
            dengan animasi premium menggunakan{" "}
            <span className="text-cyan-400 font-medium">React JS</span> &{" "}
            <span className="text-cyan-400 font-medium">Tailwind CSS</span>.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mb-8"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-black px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl font-bold text-sm hover:scale-105 hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] transition-all duration-300"
            >
              View Projects →
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 border border-slate-700 text-gray-300 px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl font-semibold text-sm hover:border-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all duration-300"
            >
              About Me
            </a>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center md:justify-start gap-3"
          >
            <span className="text-gray-600 text-xs uppercase tracking-widest">Follow</span>
            <div className="h-px w-6 bg-slate-700" />
            {[
              { href: "https://github.com/Vinss-Store",                          icon: <FaGithub />,    label: "GitHub"    },
              { href: "https://www.instagram.com/vinssstudents",                 icon: <FaInstagram />, label: "Instagram" },
              { href: "https://youtube.com/@VinssBotz",                          icon: <FaYoutube />,   label: "YouTube"   },
              { href: "https://whatsapp.com/channel/0029VaF4IIt1CYoaRgoOaX2i",  icon: <FaWhatsapp />,  label: "WhatsApp"  },
              { href: "https://t.me/VinssBoyz",                                  icon: <FaTelegram />,  label: "Telegram"  },
              { href: "https://tiktok.com/vinss_unband",                         icon: <FaTiktok />,    label: "TikTok"    },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-700/80 text-gray-500 text-base hover:border-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — responsive orbit */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative flex items-center justify-center flex-shrink-0"
          style={{
            width: ORBIT_R_MOBILE * 2 + 44 + 16,
            height: ORBIT_R_MOBILE * 2 + 44 + 16,
          }}
        >
          {/* Dashed orbit ring */}
          <div
            className="absolute rounded-full border border-slate-700/35 border-dashed pointer-events-none"
            style={{ width: ORBIT_R_MOBILE * 2, height: ORBIT_R_MOBILE * 2 }}
          />

          {/* Rotating arc */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: ORBIT_R_MOBILE * 2,
              height: ORBIT_R_MOBILE * 2,
              border: "1.5px solid transparent",
              borderTopColor: "rgba(34,211,238,0.6)",
              borderRightColor: "rgba(59,130,246,0.35)",
            }}
          />

          {/* Orbit icons */}
          {orbitIcons.map((item) => (
            <OrbitIconResponsive
              key={item.label}
              {...item}
              orbitR={ORBIT_R_MOBILE}
              duration={12}
            />
          ))}

          {/* Center: profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
            className="relative z-10"
          >
            {/* Pulsing glow */}
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.6, 0.35] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-cyan-400/20 blur-2xl scale-125 pointer-events-none"
            />
            {/* Spinning conic border */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
              className="absolute -inset-[3px] rounded-full pointer-events-none"
              style={{
                background: "conic-gradient(from 0deg, #22d3ee, #3b82f6, transparent 55%, #22d3ee)",
              }}
            />
            {/* Photo */}
            <img
              src={profileImg}
              alt="Vinss Students"
              className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-slate-950 shadow-[0_0_40px_rgba(34,211,238,0.4)]"
            />
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-600 text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-cyan-400/60 to-transparent"
        />
      </motion.div>

    </section>
  );
}

export default Hero;
