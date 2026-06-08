import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface JournalEntry {
  title: string;
  tag: string;
  image: string;
  readTime: string;
  date: string;
}

const entries: JournalEntry[] = [
  {
    title: "Crafting a Design System from Scratch",
    tag: "Design Systems",
    image: "/projects/brand_identity.png",
    readTime: "6 min read",
    date: "May 28, 2026",
  },
  {
    title: "Why HLS is the Future of Web Video",
    tag: "Engineering",
    image: "/projects/automotive_motion.png",
    readTime: "4 min read",
    date: "May 15, 2026",
  },
  {
    title: "Brutalist Influence in Digital Spaces",
    tag: "Architecture",
    image: "/projects/urban_architecture.png",
    readTime: "8 min read",
    date: "Apr 30, 2026",
  },
  {
    title: "The Psychology of Dark Mode Interfaces",
    tag: "UX Research",
    image: "/projects/human_perspective.png",
    readTime: "5 min read",
    date: "Apr 12, 2026",
  },
];

export const Journal: React.FC = () => {
  return (
    <section id="journal" className="bg-bg py-20 md:py-28 overflow-hidden border-t border-stroke/20">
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
                Journal
              </span>
            </div>
            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-text-primary mb-4">
              Recent <span className="font-display italic">thoughts</span>
            </h2>
            {/* Subtext */}
            <p className="text-sm md:text-base text-muted max-w-md font-light leading-relaxed">
              Deep dives into user interfaces, creative code, design architecture, and web development.
            </p>
          </div>

          {/* View All Button (desktop only) */}
          <a
            href="#journal"
            className="hidden md:inline-flex items-center gap-2 group relative rounded-full text-xs font-semibold tracking-wider uppercase px-6 py-3.5 hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            {/* Border wrapper */}
            <span className="absolute inset-0 rounded-full p-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-gradient -z-10" />
            {/* Inner bg */}
            <span className="absolute inset-0 rounded-full bg-surface group-hover:inset-[1.5px] transition-all duration-300 -z-10" />
            <span className="flex items-center gap-2 text-text-primary">
              View all thoughts <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        </motion.div>

        {/* Entries List */}
        <div className="flex flex-col gap-4">
          {entries.map((entry, idx) => (
            <motion.div
              key={entry.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 md:p-5 bg-surface/30 hover:bg-surface border border-stroke rounded-[32px] sm:rounded-full transition-all duration-300 group cursor-pointer"
            >
              {/* Left Column: Image, Tag & Title */}
              <div className="flex items-center gap-4 md:gap-6">
                {/* Thumbnail Circle */}
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-stroke/60 flex-shrink-0">
                  <img
                    src={entry.image}
                    alt={entry.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                {/* Text Block */}
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] text-muted tracking-widest uppercase font-semibold">
                    {entry.tag}
                  </span>
                  <h4 className="text-sm md:text-base font-normal text-text-primary transition-colors duration-300">
                    {entry.title}
                  </h4>
                </div>
              </div>

              {/* Right Column: Meta Info & Arrow */}
              <div className="flex items-center gap-4 sm:gap-6 self-end sm:self-auto text-xs text-muted pr-2 sm:pr-4">
                <span className="font-light">{entry.readTime}</span>
                <span className="w-1 h-1 rounded-full bg-stroke" />
                <span className="font-light">{entry.date}</span>
                <div className="w-8 h-8 rounded-full bg-stroke/40 border border-white/5 flex items-center justify-center group-hover:bg-text-primary group-hover:text-bg transition-all duration-300">
                  <ArrowRight className="w-4 h-4 text-text-primary group-hover:text-bg transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
