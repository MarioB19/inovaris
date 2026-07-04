"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white inline-block mb-4">
              INOVARIS
            </Link>
            <p className="text-text-secondary text-sm font-light mb-6">
              Soluciones digitales y automatizaciones inteligentes para problemas reales.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Ecosistema</h4>
            <ul className="space-y-3">
              <li><Link href="#productos" className="text-text-secondary hover:text-primary transition-colors text-sm">Catálogo de Productos</Link></li>
              <li><Link href="#ecosistema" className="text-text-secondary hover:text-primary transition-colors text-sm">Micro-SaaS</Link></li>
              <li><Link href="#ecosistema" className="text-text-secondary hover:text-primary transition-colors text-sm">Infoproductos</Link></li>
              <li><Link href="#ecosistema" className="text-text-secondary hover:text-primary transition-colors text-sm">Automatizaciones IA</Link></li>
              <li><Link href="#laboratorio" className="text-text-secondary hover:text-primary transition-colors text-sm">Laboratorio (Roadmap)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Compañía</h4>
            <ul className="space-y-3">
              <li><Link href="#proceso" className="text-text-secondary hover:text-primary transition-colors text-sm">Sobre Nosotros</Link></li>
              <li><Link href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Contacto</Link></li>
              <li><Link href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Privacidad</Link></li>
              <li><Link href="#" className="text-text-secondary hover:text-primary transition-colors text-sm">Términos de Servicio</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-text-secondary text-sm font-light mb-4">
              Únete a los creadores que reciben nuevas herramientas antes de su lanzamiento.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Tu mejor email"
                className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-text-secondary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                required
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-background hover:bg-white/90 px-4 py-3 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50"
              >
                Suscribirme
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-xs font-light">
            © {new Date().getFullYear()} Inovaris. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
