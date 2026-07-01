import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";

export default function AnimatedPage({ children }) {
  const { isAnimating } = useTheme();

  return (
    <motion.main
      layout
      className="page-wrapper"
      animate={{
        scale: isAnimating ? 0.985 : 1,
        opacity: isAnimating ? 0.96 : 1,
      }}
      transition={{
        duration: 0.35,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      {children}
    </motion.main>
  );
}
