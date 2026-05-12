'use client';

import { useState } from 'react';
import { ChevronDown, Zap, MessageCircle } from 'lucide-react';

export default function Hero() {
  const [bookingLink] = useState('https://calendly.com/syoenergy/free-inspection');

  return (
    <section id="hero" className="pt-24 pb-12 md:pt-32 md:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary via-primary to-primary/90 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-block">
              <span className="bg-secondary/20 text-secondary px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 w-fit">
                <Zap size={16} />
                Trusted by 500+ Customers
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Fix Your Power Problems —{' '}
              <span className="text-secondary">Permanently</span> ⚡
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-light/80 leading-relaxed">
              No fuel. No noise. Just stable, smart energy for your home or business. We design and install reliable solar and backup power systems that eliminate blackouts, reduce energy costs, and give you full control of your electricity.
            </p>

            {/* Key Benefits */}
            <div className="space-y-3 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <span className="text-light">Zero downtime - instant power backup</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <span className="text-light">Save up to 80% on electricity bills</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <span className="text-light">Smart monitoring & control from your phone</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <a
                href={bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary hover:bg-secondary/90 text-primary font-bold py-4 px-8 rounded-lg transition transform hover:scale-105 text-center"
              >
                Book Free Inspection
              </a>
              <a
                href="https://wa.me/234806426367?text=Hi%20SYO%20Energy%2C%20I%20need%20a%20free%20inspection"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-secondary text-secondary hover:bg-secondary/10 font-bold py-4 px-8 rounded-lg transition flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex gap-8 pt-8 text-sm text-light/70">
              <div>
                <div className="font-bold text-secondary text-lg">500+</div>
                <div>Installations</div>
              </div>
              <div>
                <div className="font-bold text-secondary text-lg">98%</div>
                <div>Satisfaction</div>
              </div>
              <div>
                <div className="font-bold text-secondary text-lg">10+</div>
                <div>Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden md:flex items-center justify-center relative h-96">
            <div className="w-80 h-80 bg-gradient-to-br from-accent/30 to-secondary/30 rounded-3xl animate-pulse"></div>
            <div className="absolute w-64 h-64 bg-secondary/10 rounded-2xl transform -rotate-6"></div>
            <div className="absolute w-72 h-72 border-2 border-accent/50 rounded-3xl transform rotate-3"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-secondary" />
      </div>
    </section>
  );
}
