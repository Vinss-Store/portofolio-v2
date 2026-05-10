import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 items-center gap-10 md:gap-16">

        {/* LEFT — Photo */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center"
        >
          {/* Outer container — responsive size */}
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">

            {/* ── Rotating dashed arc (outer) ── */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute inset-0 rounded-full"
              style={{
                background: "transparent",
                border: "1.5px dashed rgba(34,211,238,0.25)",
                borderTopColor: "rgba(34,211,238,0.8)",
                borderRightColor: "rgba(59,130,246,0.6)",
              }}
            />

            {/* ── Rotating dashed arc (inner, reverse) ── */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
              className="absolute w-4/5 h-4/5 rounded-full"
              style={{
                border: "1.5px dashed rgba(99,102,241,0.2)",
                borderBottomColor: "rgba(34,211,238,0.7)",
                borderLeftColor: "rgba(99,102,241,0.5)",
              }}
            />

            {/* ── Pulsing glow rings ── */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-cyan-400/20"
                style={{ width: `${55 + i * 7}%`, height: `${55 + i * 7}%` }}
                animate={{ scale: [1, 1.06, 1], opacity: [0.15, 0.4, 0.15] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5 + i * 0.7,
                  delay: i * 0.5,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* ── Orbiting glowing dot ── */}
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_4px_rgba(34,211,238,0.8)]" />
            </motion.div>

            {/* ── Orbiting glowing dot (reverse, blue) ── */}
            <motion.div
              className="absolute w-4/5 h-4/5"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 9, ease: "linear" }}
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_4px_rgba(96,165,250,0.8)]" />
            </motion.div>

            {/* ── Corner brackets ── */}
            {[
              "top-[14%] left-[14%] border-t-2 border-l-2 rounded-tl-lg",
              "top-[14%] right-[14%] border-t-2 border-r-2 rounded-tr-lg",
              "bottom-[14%] left-[14%] border-b-2 border-l-2 rounded-bl-lg",
              "bottom-[14%] right-[14%] border-b-2 border-r-2 rounded-br-lg",
            ].map((cls, i) => (
              <motion.div
                key={i}
                className={`absolute w-5 h-5 sm:w-6 sm:h-6 border-cyan-400/70 ${cls}`}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
              />
            ))}

            {/* ── Scan line ── */}
            <motion.div
              className="absolute left-[18%] right-[18%] h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent z-20 pointer-events-none"
              animate={{ top: ["20%", "80%", "20%"] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />

            {/* ── Central glow ── */}
            <motion.div
              animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute w-44 h-44 rounded-full bg-cyan-400/15 blur-2xl"
            />

            {/* ── Photo ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
              className="relative z-10"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 blur-xl opacity-50 scale-110" />
              <img
                src="/src/assets/profile.png"
                alt="Vinss Students"
                className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full object-cover border-[3px] border-slate-900 shadow-[0_0_50px_rgba(34,211,238,0.45)]"
              />
            </motion.div>

          </div>
        </motion.div>

        {/* RIGHT — Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section label */}
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-sm font-medium px-4 py-1.5 rounded-full mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            About Me
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-6"
          >
            <span className="text-white">Who </span>
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Am I?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 }}
            className="text-gray-400 leading-8 text-base mb-6"
          >
            Saya adalah frontend developer yang fokus membuat website modern
            menggunakan{" "}
            <span className="text-cyan-400 font-medium">React JS</span> dan{" "}
            <span className="text-cyan-400 font-medium">Tailwind CSS</span>.
            Saya menyukai UI/UX yang clean, responsive, dan animasi yang smooth.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.55 }}
            className="text-gray-400 leading-8 text-base"
          >
            Selain frontend, saya juga memiliki pengalaman di{" "}
            <span className="text-cyan-400 font-medium">Python</span>,{" "}
            <span className="text-cyan-400 font-medium">Flutter</span>, dan{" "}
            <span className="text-cyan-400 font-medium">PHP</span> untuk
            membangun aplikasi yang fungsional dan scalable.
          </motion.p>


        </motion.div>

      </div>
    </section>
  );
}

export default About;
