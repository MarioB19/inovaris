"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function Benefits() {
  const benefits = [
    {
      title: "Soluciones Concretas",
      desc: "Entras, resuelves tu problema y sigues con tu día. Nada de interfaces laberínticas."
    },
    {
      title: "Implementación Rápida",
      desc: "Sin configuraciones eternas ni manuales técnicos interminables."
    },
    {
      title: "Validación Real",
      desc: "No escribimos código por escribir. Cada producto nace de una necesidad genuina del mercado."
    },
    {
      title: "Enfoque Hispano",
      desc: "Soluciones de clase mundial ejecutadas nativamente en tu idioma."
    }
  ];

  return (
    <section className="py-24 bg-surface border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 balanced">
              Diseñado para la <span className="text-primary">velocidad</span> y la <span className="text-primary">claridad</span>
            </h2>
            <p className="text-text-secondary text-lg font-light leading-relaxed">
              ¿Por qué confiar en Inovaris? Porque construimos respetando tu activo más valioso: el tiempo.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-background rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-colors"
              >
                <CheckCircle2 className="w-6 h-6 text-primary mb-4" />
                <h4 className="text-white font-bold mb-2">{b.title}</h4>
                <p className="text-text-secondary text-sm font-light leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
