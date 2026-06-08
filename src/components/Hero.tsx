import React, { useRef, useEffect } from "react";

export const Hero: React.FC = () => {
  const heroContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastWidth = window.innerWidth;
    const fixHeight = () => {
      if (heroContainerRef.current) {
        heroContainerRef.current.style.height = `${window.innerHeight}px`;
      }
    };
    
    // Set initial fixed height
    fixHeight();

    const handleResize = () => {
      // Re-adjust height only if width changes (e.g. rotating phone, desktop window resize).
      // This prevents jumpy resizing on mobile browsers when the address bar collapses on scroll.
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        fixHeight();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={heroContainerRef}
      className="relative w-screen h-screen overflow-hidden bg-bg flex items-center justify-center select-none"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          src="https://www.pexels.com/es-es/download/video/8121422/"
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/45" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-bg via-bg/70 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center text-center">

        {/* LinkedIn Link (no container) */}
        <a
          href="https://www.linkedin.com/in/alex-gago-ponce/"
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-hero-link blur-in mb-3 md:mb-4 block text-text-primary/80 hover:text-white hover:scale-110 active:scale-95 transition-all duration-300 drop-shadow-sm"
          aria-label="Perfil de LinkedIn"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 md:w-8 md:h-8">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>

        {/* Name */}
        <h1 className="name-reveal text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display italic leading-[1.05] md:leading-[0.9] tracking-tight text-text-primary mb-3 md:mb-4 drop-shadow-md">
          Alex Gago Ponce
        </h1>

        {/* Static Subtitle */}
        <div className="blur-in text-sm md:text-base lg:text-lg font-light text-text-primary/90 mb-3 md:mb-4 flex items-center justify-center min-h-[32px]">
          <span className="font-body text-sm sm:text-base md:text-lg tracking-wide">
            Estudiante avanzado de Lic. en Finanzas en UADE
          </span>
        </div>

        {/* Description */}
        <p
          className="blur-in text-xs sm:text-sm md:text-base text-text-primary/85 max-w-xl mb-6 md:mb-8 font-light leading-relaxed scroll-mt-28 drop-shadow-sm"
        >
          Explorá mis proyectos aplicados: desde modelos econométricos en R y análisis macroeconómico, hasta nuevos desarrollos en modelado financiero y optimización de portafolios.
        </p>

        {/* CTA Buttons */}
        <div className="blur-in flex flex-row gap-4 items-center justify-center">
          {/* See Works */}
          <a
            href="#proyectos"
            onClick={(e) => scrollToSection(e, "proyectos")}
            className="relative group rounded-full text-xs sm:text-sm font-medium px-5 py-3 sm:px-7 sm:py-3.5 hover:scale-105 transition-all duration-300 overflow-hidden flex items-center justify-center"
          >
            <span className="absolute inset-0 rounded-full p-[2.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient -z-10" />
            <span className="absolute inset-0 rounded-full bg-text-primary group-hover:inset-[2px] group-hover:bg-bg transition-all duration-300 -z-10" />
            <span className="text-bg group-hover:text-text-primary transition-colors duration-300">
              Ver Proyectos
            </span>
          </a>

          {/* Contact */}
          <a
            href="#contacto"
            onClick={(e) => scrollToSection(e, "contacto")}
            className="relative group rounded-full text-xs sm:text-sm font-medium px-5 py-3 sm:px-7 sm:py-3.5 hover:scale-105 transition-all duration-300 border border-white/20 hover:border-transparent overflow-hidden flex items-center justify-center"
          >
            <span className="absolute inset-0 rounded-full p-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient -z-10" />
            <span className="absolute inset-0 rounded-full bg-bg group-hover:inset-[1.5px] transition-all duration-300 -z-10" />
            <span className="text-text-primary transition-colors duration-300">
              Contacto
            </span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none">
        <span className="text-[10px] text-text-primary/70 tracking-[0.2em] uppercase font-semibold">DESLIZAR</span>
        <div className="w-[1px] h-10 bg-stroke/90 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-text-primary animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
