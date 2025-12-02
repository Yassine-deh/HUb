import React from 'react';
import { Section } from './ui/Section';
import { PRICING } from '../constants';
import { Button } from './ui/Button';
import { Check } from 'lucide-react';
import { cn } from '../utils/cn';

export const Pricing = ({ onBook }: { onBook: () => void }) => {
  return (
    <Section id="pricing" dark className="bg-brand-cream">
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl font-bold text-brand-dark">Flexible Memberships</h2>
        <p className="text-gray-500 mt-4">No hidden fees. Cancel anytime.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {PRICING.map((tier) => (
          <div 
            key={tier.name}
            className={cn(
              "relative p-8 rounded-3xl bg-white border transition-all duration-300",
              tier.isPopular 
                ? "border-brand-terra shadow-xl scale-105 z-10" 
                : "border-gray-100 shadow-sm hover:shadow-lg"
            )}
          >
            {tier.isPopular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-terra text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                Most Popular
              </div>
            )}

            <h3 className="font-heading text-xl font-bold text-gray-900">{tier.name}</h3>
            <div className="mt-4 mb-2 flex items-baseline">
              <span className="text-4xl font-bold text-brand-dark">{tier.price}</span>
              <span className="text-gray-500 ml-2 text-sm">MAD / {tier.period}</span>
            </div>
            <p className="text-sm text-gray-500 mb-8 min-h-[40px]">{tier.description}</p>

            <Button 
              variant={tier.isPopular ? 'primary' : 'outline'} 
              fullWidth
              onClick={onBook}
            >
              Choose Plan
            </Button>

            <div className="mt-8 space-y-4">
              {tier.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check size={18} className={cn(
                    "mt-0.5",
                    tier.color === 'olive' ? 'text-brand-olive' : 
                    tier.color === 'terra' ? 'text-brand-terra' : 'text-brand-sage'
                  )} />
                  <span className="text-sm text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};