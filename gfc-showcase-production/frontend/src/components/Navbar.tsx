'use client';

import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/10"
    >
      <div className="absolute inset-x-0 top-0 h-px gfc-gradient-bg opacity-80" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center min-h-[72px] py-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-black/15 border border-white/15 shadow-lg shadow-black/10">
              <img
                src="/gfc-logo.png"
                alt="GFC"
                className="w-10 h-10 object-contain"
              />
            </div>
            <span className="font-display font-bold text-xl text-white hidden sm:inline group-hover:opacity-85 transition-opacity">
              Showcase
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2 text-white/90">
            <Link href="/category/fans" className="gfc-interactive-link">
              Fans
            </Link>
            <Link href="/category/coolers" className="gfc-interactive-link">
              Coolers
            </Link>
            <Link href="/category/washing-machines" className="gfc-interactive-link">
              Washing Machines
            </Link>
            <Link href="/products" className="gfc-interactive-link">
              All Products
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex flex-col justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
            aria-label="Toggle navigation menu"
          >
            <div className={`h-0.5 w-5 mx-auto bg-white transition-transform ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <div className={`h-0.5 w-5 mx-auto bg-white ${isOpen ? 'opacity-0' : 'opacity-80'}`} />
            <div className={`h-0.5 w-5 mx-auto bg-white transition-transform ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-2 text-white/90">
            <Link href="/category/fans" className="gfc-interactive-link w-full justify-start" onClick={() => setIsOpen(false)}>
              Fans
            </Link>
            <Link href="/category/coolers" className="gfc-interactive-link w-full justify-start" onClick={() => setIsOpen(false)}>
              Coolers
            </Link>
            <Link href="/category/washing-machines" className="gfc-interactive-link w-full justify-start" onClick={() => setIsOpen(false)}>
              Washing Machines
            </Link>
            <Link href="/products" className="gfc-interactive-link w-full justify-start" onClick={() => setIsOpen(false)}>
              All Products
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
