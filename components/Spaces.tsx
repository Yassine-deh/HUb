import React from 'react';
import { Section } from './ui/Section';
import { SPACES } from '../constants';
import { Check } from 'lucide-react';
import { Button } from './ui/Button';

export const Spaces = ({ onBook }: { onBook: () => void }) => {
  return (
    <Section id="spaces">
      <div className="mb-16">
        <span className="text-brand-terra font-bold tracking-widest uppercase text-sm">Our Spaces</span>
        <h2 className="font-heading text-4xl font-bold text-brand-dark mt-2">Find your perfect spot</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {SPACES.map((space) => (
          <div key={space.id} className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col">
            <div className="h-64 overflow-hidden relative">
               <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
               <img 
                src={space.image} 
                alt={space.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
               />
               <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider z-20">
                 {space.capacity}
               </div>
            </div>
            
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-heading text-2xl font-bold text-brand-dark">{space.title}</h3>
                <span className="text-brand-olive font-bold bg-brand-olive/10 px-3 py-1 rounded-lg text-sm whitespace-nowrap">
                  {space.price}
                </span>
              </div>
              
              <p className="text-gray-600 mb-6 line-clamp-2">{space.description}</p>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {space.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-500">
                    <span className="bg-brand-sage/20 text-brand-sage rounded-full p-1">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button variant="outline" fullWidth onClick={onBook}>
                Check Availability
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};