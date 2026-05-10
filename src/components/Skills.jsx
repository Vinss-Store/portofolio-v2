import { motion } from "framer-motion";
import {
  FaReact,
  FaPython,
  FaPhp,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaNodeJs,
} from "react-icons/fa";
import {
  SiJavascript,
  SiFlutter,
  SiTailwindcss,
  SiFramer,
  SiTypescript,
  SiFigma,
  SiMysql,
} from "react-icons/si";

const skillCategories = [
  {
    category: "Frontend",
    color: "cyan",
    skills: [
      { name: "React JS",       icon: <FaReact />,       color: "text-cyan-400",   bg: "bg-cyan-400/10",   border: "border-cyan-400/30"   },
      { name: "JavaScript",     icon: <SiJavascript />,  color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/30" },
      { name: "TypeScript",     icon: <SiTypescript />,  color: "text-blue-400",   bg: "bg-blue-400/10",   border: "border-blue-400/30"   },
      { name: "HTML5",          icon: <FaHtml5 />,       color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/30" },
      { name: "CSS3",           icon: <FaCss3Alt />,     color: "text-sky-400",    bg: "bg-sky-400/10",    border: "border-sky-400/30"    },
      { name: "Tailwind CSS",   icon: <SiTailwindcss />, color: "text-teal-400",   bg: "bg-teal-400/10",   border: "border-teal-400/30"   },
      { name: "Framer Motion",  icon: <SiFramer />,      color: "text-pink-400",   bg: "bg-pink-400/10",   border: "border-pink-400/30"   },
    ],
  },
  {
    category: "Backend & Mobile",
    color: "blue",
    skills: [
      { name: "Python",   icon: <FaPython />,   color: "text-blue-400",   bg: "bg-blue-400/10",   border: "border-blue-400/30"   },
      { name: "PHP",      icon: <FaPhp />,      color: "text-indigo-400", bg: "bg-indigo-400/10", border: "border-indigo-400/30" },
      { name: "Node JS",  icon: <FaNodeJs />,   color: "text-green-400",  bg: "bg-green-400/10",  border: "border-green-400/30"  },
      { name: "Flutter",  icon: <SiFlutter />,  color: "text-sky-400",    bg: "bg-sky-400/10",    border: "border-sky-400/30"    },
      { name: "MySQL",    icon: <SiMysql />,    color: "text-orange-300", bg: "bg-orange-300/10", border: "border-orange-300/30" },
    ],
  },
  {
    category: "Tools & Design",
    color: "purple",
    skills: [
      { name: "Git",    icon: <FaGitAlt />,  color: "text-red-400",    bg: "bg-red-400/10",    border: "border-red-400/30"    },
      { name: "Figma",  icon: <SiFigma />,   color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/30" },
    ],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">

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
            My Skills
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            <span className="text-white">Tech </span>
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Stack
            </span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto leading-7">
            Teknologi dan tools yang saya gunakan untuk membangun produk digital
            yang modern, cepat, dan scalable.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-col gap-12">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
            >
              {/* Category label */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-gray-300 font-semibold text-lg">
                  {cat.category}
                </span>
                <div className="flex-1 h-px bg-slate-700/60" />
              </div>

              {/* Skill cards */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-4"
              >
                {cat.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.08,
                      transition: { duration: 0.2 },
                    }}
                    className={`
                      flex items-center gap-3
                      ${skill.bg} ${skill.border}
                      border rounded-2xl
                      px-5 py-3
                      backdrop-blur-sm
                      cursor-default
                      group
                    `}
                  >
                    <span className={`text-2xl ${skill.color} group-hover:scale-110 transition-transform duration-200`}>
                      {skill.icon}
                    </span>
                    <span className="text-gray-200 font-medium text-sm">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
