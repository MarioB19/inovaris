"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Detectamos un problema real",
    desc: "Identificamos fricciones repetitivas y dolorosas en el trabajo diario.",
  },
  {
    num: "02",
    title: "Validamos con agilidad",
    desc: "Lanzamos una solución funcional directa (infoproducto o plantilla) para probar la necesidad.",
  },
  {
    num: "03",
    title: "Evolucionamos la solución",
    desc: "Convertimos los métodos más efectivos en herramientas automatizadas (Micro-SaaS) o automatizaciones con Inteligencia Artificial.",
  },
  {
    num: "04",
    title: "Iteramos con datos",
    desc: "Actualizamos constantemente apoyándonos en el feedback de usuarios que ejecutan todos los días.",
  }
];

export function ProcessTimeline() {
  return (
    <section id="proceso" className="py-32 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">El motor de Inovaris: Nuestro proceso</h2>
          <p className="text-lg text-text-secondary">Cómo construimos productos reales</p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8 rounded-3xl bg-surface border border-white/5 hover:border-primary/20 transition-all group"
            >
              <div className="flex-shrink-0">
                <span className="text-4xl md:text-5xl font-bold tracking-tighter text-white/10 group-hover:text-primary/30 transition-colors">
                  {step.num}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-text-secondary leading-relaxed font-light">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
