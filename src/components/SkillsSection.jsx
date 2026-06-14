import { Code2, Layout, Server, Database, Terminal } from "lucide-react";
import { motion } from "framer-motion";

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const skillGroups = [
  {
    category: "Languages",
    icon: Code2,
    skills: [
      { name: "JavaScript", icon: `${CDN}/javascript/javascript-original.svg`, glow: "rgba(247,223,30,0.35)" },
      { name: "TypeScript", icon: `${CDN}/typescript/typescript-original.svg`, glow: "rgba(49,120,198,0.35)" },
      { name: "Java", icon: `${CDN}/java/java-original.svg`, glow: "rgba(248,152,32,0.35)" },
      { name: "Python", icon: `${CDN}/python/python-original.svg`, glow: "rgba(55,118,171,0.35)" },
    ],
  },
  {
    category: "Frontend",
    icon: Layout,
    skills: [
      { name: "React.js", icon: `${CDN}/react/react-original.svg`, glow: "rgba(97,218,251,0.35)" },
      { name: "Tailwind CSS", icon: `${CDN}/tailwindcss/tailwindcss-original.svg`, glow: "rgba(56,189,248,0.35)" },
      { name: "Vite", icon: `${CDN}/vitejs/vitejs-original.svg`, glow: "rgba(189,52,254,0.35)" },
      { name: "HTML5", icon: `${CDN}/html5/html5-original.svg`, glow: "rgba(228,77,38,0.35)" },
      { name: "CSS3", icon: `${CDN}/css3/css3-original.svg`, glow: "rgba(38,77,228,0.35)" },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", icon: `${CDN}/nodejs/nodejs-original.svg`, glow: "rgba(104,160,99,0.35)" },
      { name: "Express.js", icon: `${CDN}/express/express-original.svg`, glow: "rgba(128,128,128,0.35)" },
    ],
  },
  {
    category: "Database",
    icon: Database,
    skills: [
      { name: "MySQL", icon: `${CDN}/mysql/mysql-original.svg`, glow: "rgba(0,117,143,0.35)" },
      { name: "MongoDB", icon: `${CDN}/mongodb/mongodb-original.svg`, glow: "rgba(77,179,61,0.35)" },
      { name: "SQLite", icon: `${CDN}/sqlite/sqlite-original.svg`, glow: "rgba(0,122,204,0.35)" },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: Terminal,
    skills: [
      { name: "Git", icon: `${CDN}/git/git-original.svg`, glow: "rgba(240,80,50,0.35)" },
      { name: "GitHub", icon: `${CDN}/github/github-original.svg`, glow: "rgba(128,128,128,0.35)" },
    ],
  },
];

/* ─── Animation Variants ────────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

/* ─── Component ─────────────────────────────────────────────────────── */
export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            My <span className="text-primary">Skills</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Everything I work with — from writing APIs to shipping interfaces.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {skillGroups.map((group, idx) => {
            const CategoryIcon = group.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{
                  y: -5,
                  boxShadow: "0 8px 30px rgba(0,0,0,0.08), 0 0 0 1px hsl(var(--primary) / 0.15)",
                }}
                className="bg-card/50 backdrop-blur-xs border border-border p-6 rounded-2xl shadow-xs transition-colors duration-300 text-left"
              >
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                    <CategoryIcon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-lg tracking-wide">
                    {group.category}
                  </h3>
                </div>

                {/* Skill Icons Grid */}
                <div className="flex flex-wrap gap-4">
                  {group.skills.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      className="flex flex-col items-center gap-1.5 cursor-default"
                      whileHover={{
                        scale: 1.2,
                        filter: `drop-shadow(0 0 8px ${skill.glow})`,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        width={40}
                        height={40}
                        loading="lazy"
                        className="dark:brightness-110"
                      />
                      <span className="text-[11px] font-medium text-muted-foreground text-center leading-tight">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};