import { useState, useEffect } from "react";
import { cn } from "../lib/utils";
import { Menu, X } from "lucide-react";
const navItems = [
    { name: "Home", url: "#home" },
    { name: "About", url: "#about" },
    { name: "Skills", url: "#skills" },
    { name: "Projects", url: "#projects" },
    { name: "Currently", url: "#currently" },
    { name: "Education", url: "#education" },
    { name: "Contact", url: "#contact" },
];
export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
            let current = "";
            navItems.forEach((item) => {
                const id = item.url.slice(1);
                const section = document.getElementById(id);
                if (!section) return;
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    current = id;
                }
            });
            if (current !== "") setActiveSection(current);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    const isActive = (url) => activeSection === url.slice(1);
    return (
        <nav className={cn("fixed w-full z-40 transition-all duration-300", isScrolled ? "py-3 bg-background/80 backdrop-blur shadow-xs" : "py-5")}>
            <div className="container flex items-center justify-between md:justify-around">
                <a href="#home" className="font-bold text-xl text-primary flex items-center">
                    <span className="relative z-10">
                        <span className="text-glow text-foreground">Rajan</span> Portfolio
                    </span>
                </a>
                <div className="hidden md:flex space-x-8">
                    {navItems.map((item, key) => (
                        <a href={item.url} key={key} className={cn("text-sm transition-all duration-300 relative py-1", isActive(item.url) ? "text-primary font-semibold" : "text-foreground/80 hover:text-primary")}>
                            {item.name}
                            {isActive(item.url) && (<span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />)}
                        </a>
                    ))}
                </div>
                <button onClick={() => setIsMenuOpen((prev) => !prev)} className="md:hidden p-2 mr-8 text-foreground z-50 cursor-pointer" aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                <div className={cn("fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center transition-all duration-300 md:hidden", isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}>
                    <div className="flex flex-col space-y-8 text-xl">
                        {navItems.map((item, key) => (
                            <a href={item.url} key={key} onClick={() => setIsMenuOpen(false)} className={cn("transition-colors duration-300", isActive(item.url) ? "text-primary font-semibold" : "text-foreground/80 hover:text-primary")}>
                                {item.name}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};