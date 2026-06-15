import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";

const navItems = [
  { name: "Home", url: "#home" },
  { name: "About", url: "#about" },
  { name: "Skills", url: "#skills" },
  { name: "Projects", url: "#projects" },
  { name: "Education", url: "#education" },
  { name: "Contact", url: "#contact" },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-border shadow-sm py-3">
      <div className="container mx-auto px-4 flex items-center justify-between gap-4">

        {/* Left: Logo + Theme Toggle */}
        <div className="flex items-center gap-3">
          <a href="#home" className="font-bold text-xl text-primary flex items-center">
            <span className="text-glow text-foreground">Rajan</span>&nbsp;Portfolio
          </a>

          {/* Theme toggle button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-border bg-card/60 hover:bg-card transition-colors duration-300 focus:outline-none"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun className="h-4 w-4 text-yellow-400" />
            ) : (
              <Moon className="h-4 w-4 text-blue-800" />
            )}
          </button>
        </div>

        {/* Center/Right: Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.url}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile: Hamburger */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-foreground rounded-lg hover:bg-card/60 transition-colors"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-md flex flex-col py-2">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.url}
              onClick={() => setIsMenuOpen(false)}
              className="px-6 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-card/50 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};