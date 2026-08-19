import React, { useState, useEffect } from 'react';
import { Clock, Menu, X } from 'lucide-react';

export function Navbar({ onOpenDemo }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const navLinks = [
    { label: 'Product', id: 'live-demo' },
    { label: 'How it works', id: 'journey' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-paper/95 backdrop-blur-md border-b border-surface-border py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">

          {/* Brand */}
          <a href="#" className="flex items-center gap-3 group" aria-label="Waitwise home">
            <div className="w-7 h-7 rounded-full bg-ink flex items-center justify-center text-paper group-hover:bg-accent transition-colors">
              <Clock className="w-3.5 h-3.5 stroke-[2.5px]" />
            </div>
            <span className="font-sans font-semibold text-[15px] tracking-tight text-ink">
              WAITWISE
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-[13px] font-medium text-ink-light hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-sm"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('live-demo')}
              className="flex items-center gap-2 text-[13px] font-medium text-ink hover:text-accent transition-colors ml-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-sm"
            >
              Try the demo <span className="text-lg leading-none">→</span>
            </button>
          </nav>

          {/* Mobile: Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="w-10 h-10 flex items-center justify-center text-ink hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Navigation Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-ink/20 backdrop-blur-sm" />

          {/* Menu panel */}
          <div
            className="absolute top-0 right-0 bottom-0 w-72 bg-paper border-l border-surface-border flex flex-col pt-24 pb-8 px-8 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-[15px] font-medium text-ink-light hover:text-ink py-3 border-b border-surface-border/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-sm"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('live-demo')}
                className="text-left text-[15px] font-medium text-ink py-3 mt-4 flex items-center gap-2 hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-sm"
              >
                Try the demo
                <span className="text-lg leading-none">→</span>
              </button>
            </nav>

            <div className="mt-auto">
              <p className="text-[11px] text-ink-light/50 font-mono">
                Interactive demo · Sample data
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
