import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Project {
  title: string;
  category: string;
  image: string;
  link?: string;
}

const projects: Project[] = [
  {
    title: "Analisis Estrategico",
    category: "Finanzas Corporativas",
    image: "/projects/alemania-suiza.png",
    link: "https://drive.google.com/drive/folders/1kn9JgYUskr6dSuTuWriZM8nUVrWuICZE?usp=sharing",
  },
  {
    title: "Análisis de Portafolios",
    category: "Gestión de Inversiones",
    image: "/projects/urban_architecture.png",
  },
  {
    title: "Modelos de Riesgo Financiero",
    category: "Finanzas Cuantitativas",
    image: "/projects/human_perspective.png",
  },
  {
    title: "Planificación Financiera",
    category: "Mercados y Estrategia",
    image: "/projects/brand_identity.png",
  },
];

export const SelectedWorks: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const maxIndex = isMobile ? projects.length - 1 : projects.length - 2;

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      const newMax = mobile ? projects.length - 1 : projects.length - 2;
      setCurrentIndex((prev) => Math.min(prev, newMax));
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  return (
    <section id="proyectos" className="bg-bg py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16"
        >
          <div className="flex flex-col">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
                Mis Proyectos
              </span>
            </div>
            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display italic tracking-tight text-text-primary mb-4">
              Trabajos destacados
            </h2>
            {/* Subtext */}
            <p className="text-sm md:text-base text-muted max-w-md font-light leading-relaxed">
              Una selección de mis proyectos académicos, análisis de mercado y valuaciones de inversión.
            </p>
          </div>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative w-full">
          {/* Carousel Mask */}
          <div className="overflow-hidden -mx-3 px-3">
            {/* Carousel Slider Row */}
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (isMobile ? 100 : 50)}%)`,
              }}
            >
              {projects.map((project, idx) => {
                const CardContent = (
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
                    className="group relative bg-surface border border-stroke rounded-[32px] overflow-hidden cursor-pointer aspect-[4/3] md:aspect-[16/10] shadow-lg shadow-black/10"
                  >
                    {/* Background Image */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Halftone Dot Overlay */}
                    <div className="absolute inset-0 halftone-overlay opacity-[0.12] mix-blend-multiply pointer-events-none" />

                    {/* Bottom legibility gradient overlay */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 via-black/45 to-transparent pointer-events-none z-[5] transition-opacity duration-300 group-hover:opacity-0" />

                    {/* Hover Dark Overlay and Blur */}
                    <div className="absolute inset-0 bg-bg/40 backdrop-blur-none group-hover:backdrop-blur-md transition-all duration-500 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                      {/* Centered pill with animated gradient border */}
                      <div className="p-[1.5px] rounded-full accent-gradient transform scale-90 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                        <div className="bg-white text-black px-6 py-3 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-2xl shadow-black/40">
                          {idx === 0 ? (
                            <span>ver proyecto</span>
                          ) : (
                            <>
                              <span>Ver —</span>
                              <span className="font-normal capitalize normal-case">
                                {project.title}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Static Card Text (Bottom left, visible when not hovered) */}
                    <div className="absolute bottom-6 left-6 z-10 transition-opacity duration-300 group-hover:opacity-0 pointer-events-none">
                      <p className="text-[10px] text-muted tracking-widest uppercase mb-1 font-semibold">
                        {project.category}
                      </p>
                      <h3 className="text-xl font-normal text-text-primary">
                        {project.title}
                      </h3>
                    </div>
                  </motion.div>
                );

                return (
                  <div
                    key={project.title}
                    className="w-full md:w-1/2 shrink-0 px-3"
                  >
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block focus:outline-none"
                      >
                        {CardContent}
                      </a>
                    ) : (
                      CardContent
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls (Bottom Right) */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Proyecto anterior"
              className={`w-12 h-12 rounded-full border border-stroke flex items-center justify-center transition-all duration-300 ${currentIndex === 0
                ? "opacity-30 cursor-not-allowed text-muted"
                : "bg-surface text-text-primary hover:bg-stroke/60 hover:scale-105 active:scale-95"
                }`}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === maxIndex}
              aria-label="Siguiente proyecto"
              className={`w-12 h-12 rounded-full border border-stroke flex items-center justify-center transition-all duration-300 ${currentIndex === maxIndex
                ? "opacity-30 cursor-not-allowed text-muted"
                : "bg-surface text-text-primary hover:bg-stroke/60 hover:scale-105 active:scale-95"
                }`}
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
