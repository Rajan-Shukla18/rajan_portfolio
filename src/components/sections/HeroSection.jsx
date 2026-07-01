
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MapPin, FileText } from "lucide-react";

const ROLES = [
  "Full Stack Developer",
  "React & Node.js Builder",
  "Open to Internships",
];

function useTypewriter(strings, typingSpeed = 70, deletingSpeed = 35, pauseTyping = 1800) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = strings[index];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText((prev) => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setText((prev) => fullText.slice(0, prev.length + 1));
      }, typingSpeed + Math.random() * 20);
    }

    if (!isDeleting && text === fullText) {
      clearTimeout(timer);
      timer = setTimeout(() => setIsDeleting(true), pauseTyping);
    }

    if (isDeleting && text === "") {
      clearTimeout(timer);
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % strings.length);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, index, strings, typingSpeed, deletingSpeed, pauseTyping]);

  return text;
}

const TIMELINE = {
  hi: 0.3,
  name: 0.7,
  gradientSweep: 1.4,
  typewriter: 1.6,
  openToWork: 1.8,
  description: 2.0,
  cta: 2.3,
  scroll: 2.6,
};

export const HeroSection = () => {
  const [startTypewriter, setStartTypewriter] = useState(false);
  const typedText = useTypewriter(ROLES);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartTypewriter(true);
    }, TIMELINE.typewriter * 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center
        justify-center px-4 overflow-hidden"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6 md:space-y-8">

          {/* ── Heading ── */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold
            tracking-tight select-none">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: TIMELINE.hi, ease: "easeOut" }}
            >
              Hi,
            </motion.span>{" "}
            <span className="inline-block overflow-hidden py-1 align-bottom">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: TIMELINE.name,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                I&apos;m{" "}
                <span className="relative inline-block">
                  <span className="text-gradient">Rajan Shukla</span>
                  <motion.span
                    className="absolute inset-0 text-shine-sweep
                      select-none pointer-events-none"
                    initial={{ backgroundPosition: "150% 0%" }}
                    animate={{ backgroundPosition: "-150% 0%" }}
                    transition={{
                      duration: 1.4,
                      delay: TIMELINE.gradientSweep,
                      ease: "easeInOut",
                    }}
                    aria-hidden="true"
                  >
                    Rajan Shukla
                  </motion.span>
                </span>
              </motion.span>
            </span>
          </h1>

          {/* ── Open to Work Badge ── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: TIMELINE.openToWork }}
            className="flex justify-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5
              rounded-full border border-green-500/30 bg-green-500/10
              text-green-400 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full
                  w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2
                  bg-green-500" />
              </span>
              Open to Internships · Full Stack Developer
            </span>
          </motion.div>

          {/* ── Typewriter ── */}
          <div className="min-h-[2.5rem] flex items-center justify-center">
            {startTypewriter && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-base md:text-xl lg:text-2xl font-semibold
                  tracking-wide uppercase text-primary/80"
              >
                {typedText}
                <span className="hero-cursor text-primary" aria-hidden="true">
                  |
                </span>
              </motion.div>
            )}
          </div>

          {/* ── Description ── */}
          <motion.p
            className="text-base md:text-lg lg:text-xl text-muted-foreground
              max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: TIMELINE.description, ease: "easeOut" }}
          >
            I build web apps that work — clean backend, solid APIs,
            interfaces people actually enjoy using.
          </motion.p>

          {/* ── CTA Row ── */}
          <motion.div
            className="flex flex-col sm:flex-row items-center
              justify-center gap-4 pt-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: TIMELINE.cta, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 text-sm md:text-base
              text-muted-foreground bg-card border border-border px-4 py-2
              rounded-full shadow-xs">
              <MapPin className="h-4 w-4 text-primary animate-pulse" />
              <span>Based in Mumbai, Maharashtra</span>
            </div>
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
            <a 
              href="/Resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-medium tracking-wide text-primary transition-all duration-500 ease-in-out rounded-full border border-primary/40 overflow-hidden hover:border-primary hover:text-primary-foreground hover:shadow-[0_0_20px_rgba(var(--primary),0.3)]"
            >
              {/* Background Fill Animation */}
              <span className="absolute inset-0 w-full h-full -translate-x-full bg-primary transition-transform duration-500 ease-out group-hover:translate-x-0" />
              
              <FileText className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:scale-110" />
              <span className="relative z-10">Resume</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2
          flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: TIMELINE.scroll, ease: "easeOut" }}
      >
        <span className="text-xs text-muted-foreground mb-2 tracking-wider uppercase">
          Scroll
        </span>
        <ArrowDown className="h-4 w-4 text-primary animate-bounce" />
      </motion.div>
    </section>
  );
};
