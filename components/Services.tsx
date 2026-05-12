'use client';

import { Sun, Zap, Wrench, Home } from 'lucide-react';

const services = [
  {
    icon: Sun,
    title: 'Solar Installation',
    description: 'From small setups to full energy independence. Customized solar solutions for homes and businesses with maximum efficiency.',
  },
  {
    icon: Zap,
    title: 'Backup Power Systems',
    description: 'Never experience blackouts again. Instant battery backup systems that keep your essentials running 24/7.',
  },
  {
    icon: Wrench,
    title: 'Electrical Wiring & Setup',
    description: 'Professional installation and maintenance of all electrical infrastructure for safety and reliability.',
  },
  {
    icon: Home,
    title: 'Smart Home Integration',
    description: 'Monitor and control your energy system from anywhere. Full smart automation for maximum comfort.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-secondary">Services</span>
          </h2>
          <p className="text-light/70 text-lg max-w-2xl mx-auto">
            Comprehensive energy solutions tailored to your needs. From solar installation to smart home integration.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-primary/50 backdrop-blur border border-secondary/20 rounded-2xl p-8 hover:border-secondary/50 hover:bg-primary/70 transition transform hover:scale-105 duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6">
                  <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={28} className="text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                </div>
                <p className="text-light/70 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
