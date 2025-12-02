import React from 'react';
import { Section } from './ui/Section';
import { FEATURES } from '../constants';

export const Features = () => {
  return (
    <Section dark className="bg-white">
      <div className="text-center mb-16">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-4">
          Everything you need to <br/>
          <span className="text-brand-olive">do your best work</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {FEATURES.map((feature, index) => (
          <div 
            key={index} 
            className="p-6 rounded-2xl bg-brand-cream border border-brand-sage/10 hover:shadow-soft transition-shadow duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-brand-terra shadow-sm mb-6 group-hover:scale-110 transition-transform">
              <feature.icon size={24} />
            </div>
            <h3 className="font-heading font-semibold text-xl mb-2 text-brand-dark">{feature.title}</h3>
            <p className="text-gray-500 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};