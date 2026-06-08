import React from "react";
import { Mail, ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-bg py-12 border-t border-stroke/20 select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Section: Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display italic text-lg font-medium text-text-primary">
            AGP
          </span>
          <span className="text-xs text-muted/60 font-light">
            © {new Date().getFullYear()} Alex Gago Ponce. Todos los derechos reservados.
          </span>
        </div>

        {/* Center Section: Social Links */}
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/alex-gago-ponce/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-muted hover:text-text-primary transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:alexgagoponce@gmail.com"
            className="flex items-center gap-2 text-xs text-muted hover:text-text-primary transition-colors duration-300"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>

        {/* Right Section: Scroll to Top */}
        <button
          onClick={scrollToTop}
          aria-label="Volver arriba"
          className="w-10 h-10 rounded-full border border-stroke flex items-center justify-center text-muted hover:text-text-primary hover:bg-surface hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

      </div>
    </footer>
  );
};
