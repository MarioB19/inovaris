"use client";

import { motion } from "framer-motion";

export function AuthorityManifesto() {
  return (
    <section className="py-32 bg-[#111] border-y border-white/5 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-12">
            Construimos desde la <span className="text-primary font-mono tracking-tighter">{"<trinchera/>"}</span>
          </h2>
        </motion.div>

        <div className="space-y-12 divide-y divide-white/5">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="pt-12"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Construido con enfoque práctico</h3>
            <p className="text-xl text-text-secondary leading-relaxed font-light">
              Nuestras herramientas no nacen en salas de juntas teóricas. Nacen ensuciándonos las manos, solucionando los mismos problemas a los que tú te enfrentas.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="pt-12"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Diseñado para la utilidad pura</h3>
            <p className="text-xl text-text-secondary leading-relaxed font-light">
              Somos enemigos mortales del "feature creep" (añadir botones porque sí). Menos funciones inútiles, más resultados medibles.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-12"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Evolución constante</h3>
            <p className="text-xl text-text-secondary leading-relaxed font-light">
              Lo que adquieres hoy será mejor mañana. Nos movemos a la velocidad de tu necesidad real.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
