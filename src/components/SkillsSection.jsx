import { Code2, Layout, Server, Database, Terminal, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const skillGroups = [
  {
    category: "Languages",
    icon: Code2,
    accent: "#f7df1e",
    skills: [
      { name: "JavaScript", icon: `${CDN}/javascript/javascript-original.svg` },
      { name: "TypeScript", icon: `${CDN}/typescript/typescript-original.svg` },
      { name: "Java", icon: `${CDN}/java/java-original.svg` },
      { name: "Python", icon: `${CDN}/python/python-original.svg` },
    ],
  },
  {
    category: "Frontend",
    icon: Layout,
    accent: "#61dafb",
    skills: [
      { name: "React.js", icon: `${CDN}/react/react-original.svg` },
      { name: "Tailwind CSS", icon: `${CDN}/tailwindcss/tailwindcss-original.svg` },
      { name: "Vite", icon: `${CDN}/vitejs/vitejs-original.svg` },
      { name: "HTML5", icon: `${CDN}/html5/html5-original.svg` },
      { name: "CSS3", icon: `${CDN}/css3/css3-original.svg` },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    accent: "#68a063",
    skills: [
      { name: "Node.js", icon: `${CDN}/nodejs/nodejs-original.svg` },
      { name: "Express.js", icon: `${CDN}/express/express-original.svg`, invertInDark: true },
    ],
  },
  {
    category: "Database",
    icon: Database,
    accent: "#00758f",
    skills: [
      { name: "MySQL", icon: `${CDN}/mysql/mysql-original.svg` },
      { name: "MongoDB", icon: `${CDN}/mongodb/mongodb-original.svg` },
      { name: "SQLite", icon: `${CDN}/sqlite/sqlite-original.svg` },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: Terminal,
    accent: "#f05032",
    skills: [
      { name: "Git", icon: `${CDN}/git/git-original.svg` },
      { name: "GitHub", icon: `${CDN}/github/github-original.svg`, invertInDark: true },
    ],
  },
];

/* ─── Animation Variants ────────────────────────────────────────────── */
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ─── Skill Chip Component ──────────────────────────────────────────── */
const SkillChip = ({ skill, accent, delay }) => {
  const [isTapped, setIsTapped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay,
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
      whileHover={{
        y: -6,
        boxShadow: `0 12px 24px -8px ${accent}30`,
        borderColor: `${accent}60`,
      }}
      whileTap={{ scale: 0.92 }}
      onClick={() => setIsTapped((prev) => !prev)}
      className="relative flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card/70 backdrop-blur-sm cursor-pointer select-none transition-colors duration-300 hover:bg-card"
    >
      {/* Active indicator dot */}
      <AnimatePresence>
        {isTapped && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
            style={{ background: accent, boxShadow: `0 0 6px ${accent}` }}
          />
        )}
      </AnimatePresence>

      {/* Icon */}
      <motion.div
        animate={isTapped ? { rotate: [0, -12, 12, -6, 6, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="flex-shrink-0 relative"
      >
        {/* Soft glow behind icon on tap */}
        <AnimatePresence>
          {isTapped && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute inset-0 rounded-full blur-md -z-10"
              style={{ background: `${accent}40` }}
            />
          )}
        </AnimatePresence>
        <img
          src={skill.icon}
          alt={skill.name}
          width={32}
          height={32}
          loading="lazy"
          className={skill.invertInDark ? "dark:invert dark:brightness-200" : ""}
        />
      </motion.div>

      {/* Name */}
      <span className="text-sm font-semibold text-foreground whitespace-nowrap">
        {skill.name}
      </span>
    </motion.div>
  );
};

/* ─── Main Component ────────────────────────────────────────────────── */
export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const filtered = activeCategory !== null
    ? [skillGroups[activeCategory]]
    : skillGroups;

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 -left-32 w-72 h-72 rounded-full blur-3xl opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }}
        />
        <div className="absolute bottom-20 -right-32 w-72 h-72 rounded-full blur-3xl opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }}
        />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Tech Stack
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            From crafting pixel-perfect interfaces to building robust APIs —
            here's everything in my development arsenal.
          </p>
        </motion.div>

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(null)}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 cursor-pointer ${
              activeCategory === null
                ? "bg-primary text-primary-foreground border-primary shadow-md"
                : "bg-card/60 text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            }`}
          >
            All
          </motion.button>

          {skillGroups.map((group, idx) => {
            const Icon = group.icon;
            const isActive = activeCategory === idx;
            return (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(isActive ? null : idx)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 cursor-pointer inline-flex items-center gap-2 ${
                  isActive
                    ? "text-primary-foreground border-transparent shadow-md"
                    : "bg-card/60 text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                }`}
                style={isActive ? { background: group.accent } : {}}
              >
                <Icon className="w-3.5 h-3.5" />
                {group.category}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory ?? "all"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="space-y-8"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
            >
              {filtered.map((group, gIdx) => {
                const CategoryIcon = group.icon;
                return (
                  <motion.div key={group.category} variants={cardVariants}>
                    {/* Category label row */}
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="p-2 rounded-lg"
                        style={{ background: `${group.accent}18`, color: group.accent }}
                      >
                        <CategoryIcon className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-foreground tracking-wide">
                        {group.category}
                      </h3>
                      <div className="flex-1 h-px bg-border/50" />
                    </div>

                    {/* Skill chips */}
                    <div className="flex flex-wrap gap-3">
                      {group.skills.map((skill, sIdx) => (
                        <SkillChip
                          key={skill.name}
                          skill={skill}
                          accent={group.accent}
                          delay={sIdx * 0.06}
                        />
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Always Learning footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-dashed border-primary/30 bg-primary/5">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="text-sm text-muted-foreground">
              Currently exploring{" "}
              {["Docker", "AWS", "Next.js"].map((t, i) => (
                <motion.span
                  key={t}
                  className="inline-block font-semibold text-foreground"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                >
                  {t}
                  {i < 2 ? <span className="text-muted-foreground font-normal">,{" "}</span> : ""}
                </motion.span>
              ))}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};