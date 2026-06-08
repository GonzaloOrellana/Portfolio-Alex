import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Mail } from "lucide-react";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "El correo electrónico es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "El correo electrónico no es válido.";
    }
    if (!formData.mensaje.trim()) {
      newErrors.mensaje = "El mensaje no puede estar vacío.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Replace "xdavgnjz" with your actual Formspree form ID, or configure it via .env file
    const formspreeId = import.meta.env.VITE_FORMSPREE_ID || "xdavgnjz";

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          email: formData.email,
          mensaje: formData.mensaje
        })
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ nombre: "", email: "", mensaje: "" });
        // Reset success state after a few seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        const data = await response.json();
        setErrors((prev) => ({ 
          ...prev, 
          submit: data.errors?.[0]?.message || "Hubo un problema al enviar el formulario." 
        }));
      }
    } catch {
      setErrors((prev) => ({ 
        ...prev, 
        submit: "Error de red. Por favor, intenta de nuevo más tarde." 
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="bg-bg py-20 md:py-28 border-t border-stroke/20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Column 1: Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-px bg-stroke" />
                <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
                  Contacto
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display italic tracking-tight text-text-primary mb-6">
                Hablemos de futuros proyectos
              </h2>
              <p className="text-sm md:text-base text-muted font-light leading-relaxed mb-8">
                Si buscas colaborar en investigaciones académicas, debatir sobre economía o tenés una oportunidad para un estudiante avanzado con muchas ganas de sumar experiencia, estoy a disposición.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <a
                href="mailto:alexgago@uade.edu.ar"
                className="flex items-center gap-4 p-4 rounded-2xl bg-surface border border-stroke/60 hover:border-text-primary/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-stroke/60 flex items-center justify-center text-text-primary group-hover:bg-text-primary group-hover:text-bg transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-wider font-semibold">Correo</p>
                  <p className="text-sm text-text-primary font-medium">

                  </p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/alex-gago-ponce/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-surface border border-stroke/60 hover:border-text-primary/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-stroke/60 flex items-center justify-center text-text-primary group-hover:bg-text-primary group-hover:text-bg transition-all duration-300">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-wider font-semibold">LinkedIn</p>
                  <p className="text-sm text-text-primary font-medium">Conectemos profesionalmente</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Column 2: Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-7 bg-surface border border-stroke/60 rounded-[32px] p-6 md:p-10 shadow-xl shadow-black/20"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-6"
                  noValidate
                >
                  {/* Name field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="nombre" className="text-xs text-text-primary/80 font-medium tracking-wide uppercase">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className={`w-full bg-bg border rounded-2xl px-4 py-3.5 text-sm text-text-primary placeholder:text-muted focus:outline-none transition-all duration-300 ${errors.nombre ? "border-red-500/50" : "border-stroke focus:border-text-primary/40"
                        }`}
                    />
                    {errors.nombre && (
                      <span className="text-xs text-red-400 font-light mt-0.5">{errors.nombre}</span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs text-text-primary/80 font-medium tracking-wide uppercase">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ejemplo@email.com"
                      className={`w-full bg-bg border rounded-2xl px-4 py-3.5 text-sm text-text-primary placeholder:text-muted focus:outline-none transition-all duration-300 ${errors.email ? "border-red-500/50" : "border-stroke focus:border-text-primary/40"
                        }`}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-400 font-light mt-0.5">{errors.email}</span>
                    )}
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="mensaje" className="text-xs text-text-primary/80 font-medium tracking-wide uppercase">
                      Mensaje
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={5}
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Hola, me gustaría conversar sobre..."
                      className={`w-full bg-bg border rounded-2xl px-4 py-3.5 text-sm text-text-primary placeholder:text-muted focus:outline-none resize-none transition-all duration-300 ${errors.mensaje ? "border-red-500/50" : "border-stroke focus:border-text-primary/40"
                        }`}
                    />
                    {errors.mensaje && (
                      <span className="text-xs text-red-400 font-light mt-0.5">{errors.mensaje}</span>
                    )}
                  </div>

                  {/* Submit Button (Claro) */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-2xl bg-text-primary text-bg hover:bg-text-primary/90 text-sm font-semibold px-6 py-4 mt-2 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-black/20"
                  >
                    {isSubmitting ? (
                      "Enviando..."
                    ) : (
                      <>
                        Enviar Mensaje <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  {errors.submit && (
                    <span className="text-xs text-red-400 font-light mt-1 text-center">{errors.submit}</span>
                  )}
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-text-primary mb-6" />
                  <h3 className="text-2xl font-normal text-text-primary mb-3">¡Mensaje Enviado!</h3>
                  <p className="text-sm text-muted max-w-sm leading-relaxed font-light">
                    Gracias por ponerte en contacto. Te responderé al correo electrónico provisto a la brevedad.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
