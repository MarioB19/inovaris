"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-3xl max-h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-70" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-text-secondary mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Construyendo soluciones reales</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 [text-wrap:balance]"
        >
          Herramientas digitales prácticas para personas que <span className="text-primary selection:text-white">ejecutan</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-lg md:text-xl text-text-secondary max-w-2xl mx-auto font-light leading-relaxed mb-10"
        >
          Descubre nuestro ecosistema de Micro-SaaS, infoproductos y automatizaciones de IA diseñados para resolver problemas reales. Sin rodeos, sin humo. Solo soluciones ágiles, simples y listas para usar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#productos"
            className={cn(
              "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-white",
              "bg-primary rounded-lg hover:bg-primary-hover hover:scale-105 active:scale-95 transition-all",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            )}
          >
            Explorar Productos
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#laboratorio"
            className={cn(
              "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-white",
              "bg-surface rounded-lg border border-border hover:bg-surface-hover hover:border-white/20 transition-all",
              "focus:outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-background"
            )}
          >
            Únete a la lista (Early Access)
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
