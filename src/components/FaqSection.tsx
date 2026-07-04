"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "¿Qué tipo de productos vende Inovaris?",
    answer: "Creamos Micro-SaaS (software de propósito específico), infoproductos (conocimiento accionable y plantillas) y automatizaciones de IA (agentes y flujos inteligentes) para resolver problemas concretos de forma ágil y profesional."
  },
  {
    question: "¿Cuál es la diferencia entre sus productos (Micro-SaaS, Infoproductos y Automatizaciones IA)?",
    answer: "Los infoproductos son guías, bases de datos o plantillas para aplicar manualmente. Los Micro-SaaS son herramientas en la nube que automatizan tareas específicas por ti. Las Automatizaciones de IA son sistemas inteligentes a medida que toman decisiones, procesan información y ejecutan tareas complejas de forma autónoma."
  },
  {
    question: "¿Los productos están en español?",
    answer: "Sí. Todo nuestro ecosistema de herramientas está construido nativamente para el mercado hispano."
  },
  {
    question: "¿Habrá nuevos lanzamientos?",
    answer: "Constantemente. Validamos problemas nuevos cada mes. Únete al apartado de validación para construir junto a nosotros."
  },
  {
    question: "¿Cómo sé cuál producto es para mí?",
    answer: "Nuestros productos resuelven dolores tan específicos que, si tienes el problema, sabrás inmediatamente que la solución es para ti. Explora la tienda y revisa el objetivo único de cada producto."
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-surface border-y border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Respuestas Rápidas</h2>
          <p className="text-text-secondary text-lg">FAQ</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={idx}
              className="bg-background rounded-2xl border border-white/5 overflow-hidden"
            >
              <button
                onClick={() => toggleOpen(idx)}
                className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none hover:bg-white/[0.02] transition-colors"
              >
                <h4 className="text-lg font-medium text-white pr-8">{faq.question}</h4>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-text-secondary transition-transform duration-300 flex-shrink-0",
                    openIndex === idx ? "rotate-180" : ""
                  )}
                />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-text-secondary font-light leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
