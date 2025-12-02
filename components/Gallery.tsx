import React from 'react';
import { Section } from './ui/Section';
import { GALLERY_IMAGES } from '../constants';
import { cn } from '../utils/cn';

export const Gallery = () => {
  return (
    <Section id="gallery">
      <div className="text-center mb-12">
        <h2 className="font-heading text-4xl font-bold text-brand-dark">Community Life</h2>
        <p className="text-gray-500 mt-4">A glimpse into the daily vibe at HUBSTATION.</p>
      </div>

      {/* Tailwind Masonry using Columns */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {GALLERY_IMAGES.map((img, idx) => (
          <div 
            key={idx} 
            className="break-inside-avoid relative group rounded-2xl overflow-hidden transform transition-all duration-500 hover:translate-y-[-4px]"
          >
            <img 
              src={img.src} 
              alt={img.alt} 
              className={cn("w-full object-cover", img.heightClass)}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium font-heading">{img.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};