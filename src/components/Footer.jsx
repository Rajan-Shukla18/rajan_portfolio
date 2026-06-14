import { Github, Linkedin, Mail } from "lucide-react";
export const Footer = () => {
  return (
    <footer className="w-full py-6 px-4 bg-background border-t border-border">
      <div className="container max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="space-y-1 text-center sm:text-left">
          <div className="font-medium">&copy; 2026 Rajan Shukla</div>
          <div className="text-xs italic">"Ship it, then improve it."</div>
        </div>
        <div className="flex items-center gap-5">
          <a href="https://github.com/Rajan-Shukla18" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors duration-300" aria-label="GitHub">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://www.linkedin.com/in/rajan-shukla-b02467337" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors duration-300" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="mailto:rajanshukla88503@gmail.com" className="hover:text-primary transition-colors duration-300" aria-label="Email">
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};