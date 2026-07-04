"use client";

import { motion } from "framer-motion";
import { Zap, BookOpen, Brain, FlaskConical } from "lucide-react";

const categories = [
  {
    icon: Zap,
    title: "Micro-SaaS",
    subtitle: "Herramientas ágiles.",
    description: "Software diseñado para hacer una sola cosa excepcionalmente bien. Automatiza procesos, optimiza tu tiempo y resuelve fricciones del día a día sin curvas de aprendizaje complejas.",
    benefit: "Úsalo en minutos, no en días."
  },
  {
    icon: BookOpen,
    title: "Infoproductos",
    subtitle: "Conocimiento accionable.",
    description: "Guías, plantillas y sistemas listos para implementar de inmediato. Destilamos procesos complejos en pasos simples para que pases de la teoría a la práctica y veas resultados.",
    benefit: "Cero relleno. 100% ejecución."
  },
  {
    icon: Brain,
    title: "Automatizaciones IA",
    subtitle: "Sistemas inteligentes.",
    description: "Flujos de trabajo e integraciones a medida con Inteligencia Artificial. Automatiza atención al cliente, captación, generación de contenido o tareas manuales para liberar tu tiempo.",
    benefit: "Escalabilidad e inteligencia x10."
  },
  {
    icon: FlaskConical,
    title: "Laboratorio Inovaris",
    subtitle: "En constante validación.",
    description: "Descubre lo que se está gestando. Construimos en público y validamos constantemente. Únete en etapas tempranas para acceder a lo nuevo antes que el resto.",
    benefit: "Acceso anticipado e influencia en el producto."
  }
];

export function Categories() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestro ecosistema de soluciones</h2>
          <p className="text-lg text-text-secondary">Diseñados para adaptarse a tu nivel de necesidad</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              key={cat.title}
              className="bg-surface rounded-3xl p-8 border border-white/5 hover:border-primary/20 hover:bg-surface-hover transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <cat.icon className="w-7 h-7 text-white group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{cat.title}</h3>
              <p className="text-primary text-sm font-medium mb-4">{cat.subtitle}</p>
              <p className="text-text-secondary font-light leading-relaxed mb-8 flex-grow">
                {cat.description}
              </p>
              <div className="mt-8 inline-flex items-center gap-2 text-sm text-success bg-success/10 px-3 py-1.5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-success opacity-80" />
                {cat.benefit}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
