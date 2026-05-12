'use client';

import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed w-full top-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-secondary">⚡ SYO Energy</h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-8 items-center">
            <button onClick={() => scrollToSection('services')} className="text-light hover:text-secondary transition">
              Services
            </button>
            <button onClick={() => scrollToSection('why-us')} className="text-light hover:text-secondary transition">
              Why Us
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-light hover:text-secondary transition">
              Contact
            </button>
            <a
              href="https://wa.me/234806426367?text=Hi%20SYO%20Energy%2C%20I%20need%20a%20free%20inspection"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-accent text-primary px-4 py-2 rounded-lg font-semibold hover:bg-accent/90 transition"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X size={24} className="text-secondary" />
            ) : (
              <Menu size={24} className="text-secondary" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <button
              onClick={() => scrollToSection('services')}
              className="text-left text-light hover:text-secondary transition py-2"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('why-us')}
              className="text-left text-light hover:text-secondary transition py-2"
            >
              Why Us
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-left text-light hover:text-secondary transition py-2"
            >
              Contact
            </button>
            <a
              href="https://wa.me/234806426367?text=Hi%20SYO%20Energy%2C%20I%20need%20a%20free%20inspection"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-accent text-primary px-4 py-2 rounded-lg font-semibold hover:bg-accent/90 transition w-full justify-center"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
