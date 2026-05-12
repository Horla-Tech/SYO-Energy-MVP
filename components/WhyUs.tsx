'use client';

import { TrendingDown, Zap, Leaf, Users } from 'lucide-react';

const reasons = [
  {
    icon: TrendingDown,
    title: 'Slash Your Costs',
    description: 'Save up to 80% on electricity bills with our efficient solar systems.',
  },
  {
    icon: Zap,
    title: 'Instant Power',
    description: 'Zero-delay backup power. Never sit in darkness during blackouts again.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'Clean energy solutions that reduce your carbon footprint and help the planet.',
  },
  {
    icon: Users,
    title: 'Expert Support',
    description: '10+ years of experience with 24/7 customer support for peace of mind.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark to-primary/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-secondary">SYO Energy</span>?
          </h2>
          <p className="text-light/70 text-lg max-w-2xl mx-auto">
            We don't just sell systems. We provide energy independence, reliability, and peace of mind.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="flex gap-6 p-6 rounded-xl bg-white/5 hover:bg-white/10 border border-secondary/10 hover:border-secondary/30 transition"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <Icon size={24} className="text-secondary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
                  <p className="text-light/70">{reason.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-primary/50 backdrop-blur border border-secondary/20 rounded-2xl p-12 grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold text-secondary mb-2">500+</div>
            <p className="text-light/70">Successful Installations</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-secondary mb-2">98%</div>
            <p className="text-light/70">Customer Satisfaction Rate</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-secondary mb-2">10+</div>
            <p className="text-light/70">Years in Business</p>
          </div>
        </div>
      </div>
    </section>
  );
}
