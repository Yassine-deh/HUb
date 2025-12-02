import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Section } from './ui/Section';

interface HeroProps {
  onBookNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <Section className="pt-32 pb-20 md:pt-48 md:pb-32">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-sage/10 text-brand-olive text-sm font-medium animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-olive opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-olive"></span>
            </span>
            New in Agadir City
          </div>
          
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-brand-dark leading-[1.1]">
            Work where <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-terra to-brand-sand">
              inspiration
            </span> blooms.
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-md font-sans leading-relaxed">
            The first 360° coworking space in Agadir. Private desks, podcast studios, and a sunny community for creators.
            <span className="block mt-2 text-brand-olive font-medium italic">"Ahlan wa Sahlan bikum"</span>
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" onClick={onBookNow} className="group">
              Join the Hub
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="ghost" size="lg" className="gap-2">
              <PlayCircle className="w-5 h-5" />
              Watch Video
            </Button>
          </div>
        </div>

        {/* Right Visuals */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-brand-sand/20 to-brand-sage/20 rounded-[2rem] blur-2xl opacity-70 animate-pulse"></div>
          <div className="relative grid grid-cols-2 gap-4">
             <img 
                src="https://picsum.photos/400/500?random=100" 
                alt="Coworking interior" 
                className="rounded-2xl shadow-2xl object-cover h-64 w-full lg:h-80 lg:translate-y-12 hover:scale-[1.02] transition-transform duration-500"
              />
              <img 
                src="https://picsum.photos/400/500?random=101" 
                alt="People working" 
                className="rounded-2xl shadow-2xl object-cover h-64 w-full lg:h-80 hover:scale-[1.02] transition-transform duration-500"
              />
          </div>
          
          {/* Floating Badge */}
          <div className="absolute bottom-8 -left-8 glass-panel p-4 rounded-xl shadow-glass animate-bounce-slow hidden md:block">
            <div className="flex -space-x-3 mb-2">
               {[1,2,3].map(i => (
                 <img key={i} src={`https://picsum.photos/40/40?random=${i+50}`} className="w-10 h-10 rounded-full border-2 border-white" alt="member" />
               ))}
            </div>
            <p className="text-xs font-bold text-brand-dark">50+ Creators joined</p>
          </div>
        </div>
      </div>
    </Section>
  );
};