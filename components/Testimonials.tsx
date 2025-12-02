import React from 'react';
import { Section } from './ui/Section';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export const Testimonials = () => {
  return (
    <Section className="bg-brand-cream">
      <div className="text-center mb-16">
         <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark">Loved by Creators</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
             <Quote className="absolute top-6 right-6 text-brand-sand/30" size={40} />
             
             <p className="text-gray-600 mb-6 relative z-10 leading-relaxed">"{t.content}"</p>
             
             <div className="flex items-center gap-4">
               <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
               <div>
                 <div className="font-bold text-brand-dark">{t.name}</div>
                 <div className="text-xs text-brand-olive uppercase tracking-wider">{t.role}</div>
               </div>
             </div>
          </div>
        ))}
      </div>
    </Section>
  );
};