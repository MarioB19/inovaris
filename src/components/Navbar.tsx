"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold tracking-tight text-white hover:text-white/80 transition-colors">
              INOVARIS
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="#ecosistema" className="text-text-secondary hover:text-white transition-colors px-3 py-2 text-sm font-medium">Ecosistema</Link>
              <Link href="#proceso" className="text-text-secondary hover:text-white transition-colors px-3 py-2 text-sm font-medium">Proceso</Link>
              <Link href="#productos" className="text-text-secondary hover:text-white transition-colors px-3 py-2 text-sm font-medium">Productos</Link>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-white hover:bg-white/5 focus:outline-none"
            >
              <span className="sr-only">Abrir menú principal</span>
              {isOpen ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-surface border-b border-white/5">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="#ecosistema" onClick={() => setIsOpen(false)} className="text-text-secondary hover:text-white block px-3 py-2 rounded-md text-base font-medium">Ecosistema</Link>
            <Link href="#proceso" onClick={() => setIsOpen(false)} className="text-text-secondary hover:text-white block px-3 py-2 rounded-md text-base font-medium">Proceso</Link>
            <Link href="#productos" onClick={() => setIsOpen(false)} className="text-text-secondary hover:text-white block px-3 py-2 rounded-md text-base font-medium">Productos</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
