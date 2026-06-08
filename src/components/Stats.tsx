import React from "react";
import { motion } from "framer-motion";

interface StatItem {
  number: string;
  label: string;
}

const stats: StatItem[] = [
  {
    number: "20+",
    label: "Years Experience",
  },
  {
    number: "95+",
    label: "Projects Done",
  },
  {
    number: "200%",
    label: "Satisfied Clients",
  },
];

export const Stats: React.FC = () => {
  return (
    <section id="stats" className="bg-bg py-20 md:py-28 overflow-hidden border-t border-stroke/20">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-center"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center text-center ${
                idx !== 0 ? "md:border-l md:border-stroke/30" : ""
              }`}
            >
              {/* Stat Number */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
                className="text-6xl md:text-7xl font-display italic font-semibold leading-none mb-3 text-accent-gradient bg-clip-text"
                style={{
                  background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {stat.number}
              </motion.div>
              {/* Stat Label */}
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.2em] font-medium max-w-[150px] leading-relaxed">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
