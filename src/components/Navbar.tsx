import React, { useEffect, useState } from "react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll position for shadow and active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      // Simple active section detection
      const sections = ["home", "sobre-mi", "proyectos", "contacto"];
      const scrollPosition = window.scrollY + 200; // Offset for detection

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-all duration-300 ${
          isScrolled ? "shadow-lg shadow-black/30 bg-surface/90 border-white/20" : ""
        }`}
      >
        <div className="flex items-center gap-1.5">
          {/* Logo Pill */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="group relative w-9 h-9 flex items-center justify-center focus:outline-none"
          >
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full p-[1.5px] transition-transform duration-500 group-hover:rotate-180 bg-gradient-to-r from-[#89AACC] to-[#4E85BF]">
              <div className="w-full h-full rounded-full bg-bg" />
            </div>
            {/* Inner Content */}
            <span className="relative font-display italic text-[13px] text-text-primary select-none transition-transform duration-300 group-hover:scale-110">
              AGP
            </span>
          </a>

          {/* Divider */}
          <div className="hidden sm:block w-px h-5 bg-stroke mx-1.5" />

          {/* Navigation Links */}
          <div className="flex items-center">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className={`text-xs sm:text-sm font-medium rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                activeSection === "home"
                  ? "text-text-primary bg-stroke/50"
                  : "text-muted hover:text-text-primary hover:bg-stroke/50"
              }`}
            >
              Inicio
            </a>
            <a
              href="#sobre-mi"
              onClick={(e) => handleNavClick(e, "sobre-mi")}
              className={`text-xs sm:text-sm font-medium rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                activeSection === "sobre-mi"
                  ? "text-text-primary bg-stroke/50"
                  : "text-muted hover:text-text-primary hover:bg-stroke/50"
              }`}
            >
              Sobre mí
            </a>
            <a
              href="#proyectos"
              onClick={(e) => handleNavClick(e, "proyectos")}
              className={`text-xs sm:text-sm font-medium rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                activeSection === "proyectos"
                  ? "text-text-primary bg-stroke/50"
                  : "text-muted hover:text-text-primary hover:bg-stroke/50"
              }`}
            >
              Proyectos
            </a>
            <a
              href="#contacto"
              onClick={(e) => handleNavClick(e, "contacto")}
              className={`text-xs sm:text-sm font-medium rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 ${
                activeSection === "contacto"
                  ? "text-text-primary bg-stroke/50"
                  : "text-muted hover:text-text-primary hover:bg-stroke/50"
              }`}
            >
              Contacto
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
