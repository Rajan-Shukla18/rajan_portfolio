import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";

export default function AppShell({ children }) {
  const { isChanging } = useTheme();

  return (
    <motion.div
      className="app-shell"
      animate={{
        scale: isChanging ? 0.99 : 1,
      }}
      transition={{
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
