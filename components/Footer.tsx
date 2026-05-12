'use client';

import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary border-t border-secondary/20 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-secondary mb-4">⚡ SYO Energy</h3>
            <p className="text-light/70 text-sm leading-relaxed">
              Providing reliable, sustainable energy solutions for homes and businesses across Nigeria.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-light/70 text-sm">
              <li>
                <a href="#services" className="hover:text-secondary transition">
                  Solar Installation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-secondary transition">
                  Backup Power Systems
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-secondary transition">
                  Electrical Wiring
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-secondary transition">
                  Smart Home Integration
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-light/70 text-sm">
              <li>
                <a href="#hero" className="hover:text-secondary transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-secondary transition">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-secondary transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Get in Touch</h4>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+234806426367"
                className="flex items-center gap-2 text-light/70 hover:text-secondary transition"
              >
                <Phone size={16} />
                +234 806 426 3647
              </a>
              <a
                href="mailto:yussufsanni19@gmail.com"
                className="flex items-center gap-2 text-light/70 hover:text-secondary transition"
              >
                <Mail size={16} />
                yussufsanni19@gmail.com
              </a>
              <div className="flex items-start gap-2 text-light/70">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Nigeria</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-secondary/20 py-8">
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center text-light/70 text-sm">
            <p>&copy; {currentYear} SYO Energy Solutions. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-secondary transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-secondary transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
