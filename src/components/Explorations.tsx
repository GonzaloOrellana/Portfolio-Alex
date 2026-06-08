import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  image: string;
  rotation: string;
}

const leftColumnItems: GalleryItem[] = [
  {
    id: 1,
    title: "Cyber Cruise",
    image: "/projects/automotive_motion.png",
    rotation: "-4deg",
  },
  {
    id: 2,
    title: "Abstract Angle",
    image: "/projects/urban_architecture.png",
    rotation: "3deg",
  },
  {
    id: 3,
    title: "Neon Flow",
    image: "/projects/cyberpunk_glitch.png",
    rotation: "-6deg",
  },
];

const rightColumnItems: GalleryItem[] = [
  {
    id: 4,
    title: "Projection Eye",
    image: "/projects/human_perspective.png",
    rotation: "5deg",
  },
  {
    id: 5,
    title: "Minimal Form",
    image: "/projects/brand_identity.png",
    rotation: "-3deg",
  },
  {
    id: 6,
    title: "Wood & Concrete",
    image: "/projects/brutalist_oasis.png",
    rotation: "4deg",
  },
];

export const Explorations: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const colLeftRef = useRef<HTMLDivElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);

  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  // Esc key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // GSAP ScrollTrigger configuration
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const content = contentRef.current;
    const colLeft = colLeftRef.current;
    const colRight = colRightRef.current;

    if (!container || !content || !colLeft || !colRight) return;

    const ctx = gsap.context(() => {
      // Pin center content layer
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        pin: content,
        pinSpacing: false,
      });

      // Left Column parallax (scrolling up slower)
      gsap.fromTo(
        colLeft,
        { y: "15vh" },
        {
          y: "-15vh",
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // Right Column parallax (scrolling up faster)
      gsap.fromTo(
        colRight,
        { y: "40vh" },
        {
          y: "-40vh",
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="explorations"
      ref={containerRef}
      className="relative w-screen min-h-[300vh] bg-bg overflow-hidden border-t border-stroke/20"
    >
      {/* Layer 1: Pinned Center Content */}
      <div
        ref={contentRef}
        className="absolute top-0 left-0 w-full h-screen z-10 flex flex-col items-center justify-center pointer-events-none select-none"
      >
        <div className="text-center px-6 max-w-lg pointer-events-auto">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
              Explorations
            </span>
            <span className="w-8 h-px bg-stroke" />
          </div>
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-text-primary mb-4">
            Visual <span className="font-display italic">playground</span>
          </h2>
          {/* Subtext */}
          <p className="text-xs md:text-sm text-muted mb-8 font-light leading-relaxed">
            A sandbox of visual concepts, design studies, and web experiments created for pure expression.
          </p>
          {/* Dribbble Button */}
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noreferrer"
            className="relative group rounded-full text-[10px] font-semibold uppercase tracking-wider px-6 py-3.5 hover:scale-105 transition-all duration-300 overflow-hidden inline-flex items-center gap-1.5"
          >
            {/* Border wrapper */}
            <span className="absolute inset-0 rounded-full p-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient -z-10" />
            {/* Inner bg */}
            <span className="absolute inset-0 rounded-full bg-surface group-hover:inset-[1.5px] transition-all duration-300 -z-10" />
            <span className="flex items-center gap-1.5 text-text-primary">
              View Dribbble <span className="font-sans text-[10px]">↗</span>
            </span>
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax Columns */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-32 flex justify-between pointer-events-none">
        {/* Left Column */}
        <div
          ref={colLeftRef}
          className="w-1/2 md:w-5/12 flex flex-col items-start gap-24 md:gap-40 pointer-events-auto"
        >
          {leftColumnItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="aspect-square w-full max-w-[260px] md:max-w-[320px] rounded-3xl overflow-hidden border border-stroke bg-surface cursor-pointer group hover:scale-[1.03] hover:shadow-2xl hover:shadow-black/50 transition-all duration-500"
              style={{ transform: `rotate(${item.rotation})` }}
            >
              <div className="w-full h-full relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div>
                    <p className="text-[9px] text-muted tracking-wider uppercase mb-0.5">Project</p>
                    <h5 className="text-xs font-normal text-text-primary">{item.title}</h5>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div
          ref={colRightRef}
          className="w-1/2 md:w-5/12 flex flex-col items-end gap-24 md:gap-40 pointer-events-auto"
        >
          {rightColumnItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="aspect-square w-full max-w-[260px] md:max-w-[320px] rounded-3xl overflow-hidden border border-stroke bg-surface cursor-pointer group hover:scale-[1.03] hover:shadow-2xl hover:shadow-black/50 transition-all duration-500"
              style={{ transform: `rotate(${item.rotation})` }}
            >
              <div className="w-full h-full relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div>
                    <p className="text-[9px] text-muted tracking-wider uppercase mb-0.5">Project</p>
                    <h5 className="text-xs font-normal text-text-primary">{item.title}</h5>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 text-muted hover:text-text-primary text-[10px] font-semibold uppercase tracking-widest flex items-center gap-1 bg-surface/80 border border-stroke px-4 py-2 rounded-full backdrop-blur-sm transition-colors duration-300 cursor-pointer"
              onClick={() => setSelectedItem(null)}
            >
              <X className="w-3.5 h-3.5" /> Close
            </button>

            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative max-w-3xl w-full overflow-hidden rounded-[24px] border border-white/10 bg-surface shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-[4/3] w-full bg-black">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Bottom Info Bar */}
              <div className="p-6 bg-surface flex flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-normal text-text-primary leading-tight">
                    {selectedItem.title}
                  </h4>
                  <p className="text-[10px] text-muted tracking-wider uppercase mt-1">
                    Visual Exploration — '26
                  </p>
                </div>
                <div className="p-[1.5px] rounded-full accent-gradient hover:scale-105 transition-all duration-300">
                  <a
                    href="https://dribbble.com"
                    target="_blank"
                    rel="noreferrer"
                    className="block bg-bg text-text-primary px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-transparent hover:text-bg transition-colors duration-300"
                  >
                    Dribbble
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
