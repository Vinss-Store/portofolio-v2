import { motion } from "framer-motion";
import { FaInstagram, FaYoutube, FaWhatsapp, FaTelegram, FaTiktok, FaGithub, FaHeart } from "react-icons/fa";

const socials = [
  { href: "https://github.com/Vinss-Store",                         icon: <FaGithub />,    label: "GitHub"    },
  { href: "https://www.instagram.com/vinssstudents",                icon: <FaInstagram />, label: "Instagram" },
  { href: "https://youtube.com/@VinssBotz",                         icon: <FaYoutube />,   label: "YouTube"   },
  { href: "https://whatsapp.com/channel/0029VaF4IIt1CYoaRgoOaX2i", icon: <FaWhatsapp />,  label: "WhatsApp"  },
  { href: "https://t.me/VinssBoyz",                                 icon: <FaTelegram />,  label: "Telegram"  },
  { href: "https://tiktok.com/vinss_unband",                        icon: <FaTiktok />,    label: "TikTok"    },
];

const navLinks = [
  { href: "#home",     label: "Home"     },
  { href: "#about",    label: "About"    },
  { href: "#skills",   label: "Skills"   },
  { href: "#projects", label: "Projects" },
];

function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden">

      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-12">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-black font-black text-sm">V</span>
              <span className="text-xl font-bold text-white">Vinss<span className="text-cyan-400">.</span></span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs leading-6">
              Frontend Developer yang membangun pengalaman digital modern dan interaktif.
            </p>
          </motion.div>

          {/* Nav links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-6"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-500 text-sm hover:text-cyan-400 transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex gap-3"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-800 text-gray-500 text-base hover:border-cyan-400/50 hover:text-cyan-400 hover:bg-cyan-400/5 transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© 2026 Vinss Students. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <FaHeart className="text-red-500 text-[10px]" /> using React & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
