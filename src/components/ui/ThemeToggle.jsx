import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="focus:outline-none flex items-center justify-center transition-transform hover:scale-105"
      aria-label="Toggle theme"
    >
      <div
        className="relative w-14 h-8 rounded-full border border-white/10
        bg-black/10 dark:bg-white/10 backdrop-blur-xl shadow-inner"
      >
        <motion.div
          layout
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
          className="absolute top-1 left-1 w-6 h-6 rounded-full
            bg-gradient-to-br from-cyan-400 to-blue-600
            flex items-center justify-center text-white shadow-md"
          animate={{
            x: theme === "dark" ? 24 : 0,
          }}
        >
          <AnimatePresence mode="wait">
            {theme === "dark" ? (
              <motion.div
                key="moon"
                initial={{ opacity: 0, rotate: -180, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 180, scale: 0.6 }}
              >
                <Moon size={14} />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ opacity: 0, rotate: -180, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 180, scale: 0.6 }}
              >
                <Sun size={14} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </button>
  );
}