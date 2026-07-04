"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";

export function AboutSection() {
  return (
    <section id="ecosistema" className="py-24 bg-surface border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Más que una tienda. <br />
              <span className="text-primary">Un ecosistema de utilidad.</span>
            </h2>
            <div className="space-y-6 text-text-secondary text-lg font-light leading-relaxed">
              <p>
                Inovaris es el espacio donde convertimos problemas comunes en soluciones
                digitales prácticas. Empezamos validando necesidades reales a través de
                infoproductos directos y accionables.
              </p>
              <p>
                Si la solución exige automatización o inteligencia, la evolucionamos a un Micro-SaaS completo o implementamos sistemas avanzados con Inteligencia Artificial.
              </p>
              <div className="p-6 bg-background rounded-xl border border-white/5 mt-8">
                <p className="text-white font-medium mb-2">¿El resultado para ti?</p>
                <p className="text-base text-text-secondary">
                  Cero fricción. Cero teoría innecesaria. Siempre tienes acceso a
                  herramientas validadas y enfocadas exclusivamente en resolver.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Visual Diagram */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative h-full min-h-[400px] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-3xl -z-10" />
            
            <div className="flex flex-col gap-6 w-full max-w-md">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-hover border border-white/10 shadow-xl">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-bold text-white">1</div>
                <div>
                  <h3 className="text-white font-medium">Problema Real</h3>
                  <p className="text-sm text-text-secondary">Identificamos fricción</p>
                </div>
              </div>
              
              <div className="flex justify-center -my-2 text-primary">
                <ArrowRightIcon className="w-6 h-6 rotate-90" />
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-hover border border-white/10 shadow-xl ml-8">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-bold text-white">2</div>
                <div>
                  <h3 className="text-white font-medium">Infoproducto</h3>
                  <p className="text-sm text-text-secondary">Solución manual validada</p>
                </div>
              </div>

              <div className="flex justify-center -my-2 text-primary ml-8">
                <ArrowRightIcon className="w-6 h-6 rotate-90" />
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-primary/20 border border-primary/30 shadow-xl shadow-primary/10 ml-16 transform transition-transform hover:scale-105">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">3</div>
                <div>
                  <h3 className="text-white font-medium">Micro-SaaS & Automatizaciones IA</h3>
                  <p className="text-sm text-text-secondary">Automatización e inteligencia completa</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
