import React from "react";
import { motion } from "framer-motion";
import fotoCv from "../assets/Foto cv.png";
import fotoFinlab from "../assets/foto-finlab.jpg";


export const AboutMe: React.FC = () => {
  return (
    <section id="sobre-mi" className="bg-bg py-20 md:py-28 overflow-hidden border-t border-stroke/20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16 items-start">

          {/* Column 1: Header, Description & Curved Arrow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col h-full justify-between"
          >
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-text-primary mb-6 font-display">
                Sobre mí
              </h2>
              <p className="text-sm md:text-base text-muted font-light leading-relaxed max-w-sm">
                Como estudiante de 3er año de la Licenciatura en Finanzas en UADE, mi enfoque se centra en conectar el rigor cuantitativo con la estrategia de negocios. Me apasiona analizar mercados, estructurar datos y proyectar escenarios macroeconómicos. Mi objetivo es llevar esta sólida base analítica al ámbito corporativo, dando mis primeros pasos en el mercado laboral para aportar dinamismo, organización metódica y un gran compromiso a equipos de trabajo que busquen optimizar sus resultados.
              </p>
            </div>
          </motion.div>

          {/* Column 2: Central Portrait (No container, full color) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="w-full"
          >
            <img
              src={fotoCv}
              alt="Alex Gago Ponce - Central"
              className="w-full h-[400px] md:h-[450px] lg:h-[500px] object-cover rounded-[32px]"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)"
              }}
            />
          </motion.div>

          {/* Column 3: Secondary Card & Star Bullet Points */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-10"
          >
            {/* Small Portrait Card (full color, horizontal) */}
            <div className="relative w-72 h-48 rounded-3xl overflow-hidden border border-stroke mx-auto md:mx-0 shadow-lg shadow-black/20 order-last md:order-none">
              <img
                src={fotoFinlab}
                alt="Alex Gago Ponce - Profile"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Sparkle Bullets */}
            <div className="flex flex-col gap-6 order-first md:order-none">
              {/* Bullet 1 */}
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-text-primary flex items-center justify-center shrink-0 shadow-md">
                  {/* Four-point Star SVG */}
                  <svg className="w-4 h-4 text-bg" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L15.3 8.7L22 12L15.3 15.3L12 22L8.7 15.3L2 12L8.7 8.7Z" />
                  </svg>
                </div>
                <p className="text-xs md:text-sm text-muted font-light leading-relaxed pt-0.5 font-body">
                  En el Club de Finanzas UADE gestiono la vinculación con líderes del sector. Este espacio me permite analizar el mercado en tiempo real, debatir estrategias de inversión y rodearme de profesionales que impulsan mi desarrollo.
                </p>
              </div>

              {/* Bullet 2 */}
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-text-primary flex items-center justify-center shrink-0 shadow-md">
                  {/* Four-point Star SVG */}
                  <svg className="w-4 h-4 text-bg" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L15.3 8.7L22 12L15.3 15.3L12 22L8.7 15.3L2 12L8.7 8.7Z" />
                  </svg>
                </div>
                <p className="text-xs md:text-sm text-muted font-light leading-relaxed pt-0.5 font-body">
                  Complemento mi visión económica con certificaciones de Bloomberg, Excel avanzado y R para transformar grandes volúmenes de datos en decisiones rentables.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
