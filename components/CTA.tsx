'use client';

import { Phone, Mail, MessageCircle, Calendar } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready for <span className="text-secondary">Stable Energy</span>?
          </h2>
          <p className="text-light/70 text-lg max-w-2xl mx-auto">
            Get your free inspection today and discover how much you can save.
          </p>
        </div>

        {/* CTA Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Booking */}
          <a
            href="https://calendly.com/syoenergy/free-inspection"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl p-8 text-primary hover:shadow-2xl transition transform hover:scale-105 cursor-pointer"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                <Calendar size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Book Inspection</h3>
                <p className="text-primary/80">Schedule online</p>
              </div>
            </div>
            <p className="text-primary/90 mb-4">
              Choose your preferred date and time for a free professional inspection.
            </p>
            <div className="inline-block text-primary font-bold underline group-hover:no-underline">
              Schedule Now →
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/234806426367?text=Hi%20SYO%20Energy%2C%20I%20need%20a%20free%20inspection"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-br from-accent to-accent/80 rounded-2xl p-8 text-primary hover:shadow-2xl transition transform hover:scale-105 cursor-pointer"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                <MessageCircle size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Chat on WhatsApp</h3>
                <p className="text-primary/80">Instant response</p>
              </div>
            </div>
            <p className="text-primary/90 mb-4">
              Message us directly for quick answers and personalized recommendations.
            </p>
            <div className="inline-block text-primary font-bold underline group-hover:no-underline">
              Start Chat →
            </div>
          </a>
        </div>

        {/* Contact Info */}
        <div className="bg-primary/50 backdrop-blur border border-secondary/20 rounded-2xl p-12">
          <h3 className="text-2xl font-bold mb-8 text-center">Direct Contact</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Phone */}
            <a
              href="tel:+234806426367"
              className="flex items-center gap-4 p-6 bg-white/5 rounded-xl hover:bg-white/10 transition border border-secondary/10 hover:border-secondary/30"
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone size={24} className="text-secondary" />
              </div>
              <div>
                <p className="text-light/70 text-sm">Phone</p>
                <p className="text-xl font-bold text-white">+234 806 426 3647</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:yussufsanni19@gmail.com"
              className="flex items-center gap-4 p-6 bg-white/5 rounded-xl hover:bg-white/10 transition border border-secondary/10 hover:border-secondary/30"
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail size={24} className="text-secondary" />
              </div>
              <div>
                <p className="text-light/70 text-sm">Email</p>
                <p className="text-xl font-bold text-white">yussufsanni19@gmail.com</p>
              </div>
            </a>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 text-center">
          <p className="text-light/70 mb-6">Trusted by businesses across Nigeria</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-light/70">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
              100% Professional
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
              24/7 Support
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
              Quality Guaranteed
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
