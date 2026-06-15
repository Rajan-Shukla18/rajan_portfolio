import { useState } from "react";
import { Menu, X } from "lucide-react";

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

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-background border-b border-border shadow-sm py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        
        {/* Logo Info */}
        <a href="#home" className="font-bold text-xl text-primary flex items-center">
          <span className="text-glow text-foreground">Rajan</span> Portfolio
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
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

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-foreground"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-md flex flex-col py-2">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.url}
              onClick={() => setIsMenuOpen(false)}
              className="px-6 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-card transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};