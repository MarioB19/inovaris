"use client";

import { motion } from "framer-motion";
import { Zap, FileText, Brain, ArrowRight } from "lucide-react";

const placeholderProducts = [
  {
    id: 1,
    tag: "⚡ Software",
    name: "Nombre de tu Micro-SaaS",
    benefit: "Automatiza tu flujo de trabajo en menos de 5 minutos, sin escribir código.",
    cta: "Ver detalles",
    icon: Zap,
    popular: true
  },
  {
    id: 2,
    tag: "📑 Sistema",
    name: "Nombre de tu Infoproducto",
    benefit: "El framework validado paso a paso para organizar tu operativa desde cero.",
    cta: "Obtener acceso",
    icon: FileText
  },
  {
    id: 3,
    tag: "🤖 Automatización IA",
    name: "Sistemas & Agentes de IA",
    benefit: "Agentes y flujos a medida para delegar atención al cliente, captación o tareas repetitivas.",
    cta: "Ver demo",
    icon: Brain
  }
];

export function FeaturedProducts() {
  return (
    <section id="productos" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:flex md:items-end justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Lo más útil de Inovaris en este momento</h2>
            <p className="text-lg text-text-secondary">Explora las herramientas diseñadas para ahorrarte horas de trabajo esta misma semana.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {placeholderProducts.map((p, i) => (
             <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="flex flex-col bg-surface rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-all select-none group"
             >
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-text-secondary">
                    <p.icon className="w-3.5 h-3.5" />
                    {p.tag}
                  </div>
                  {p.popular && (
                    <span className="text-[10px] uppercase font-bold tracking-wider text-primary">Destacado</span>
                  )}
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{p.name}</h3>
                  <p className="text-text-secondary font-light leading-relaxed min-h-[80px]">
                    {p.benefit}
                  </p>
                </div>

                <button className="mt-auto inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors">
                  {p.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
