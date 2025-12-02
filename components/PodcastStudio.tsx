import React from 'react';
import { Section } from './ui/Section';
import { Mic, Play } from 'lucide-react';

export const PodcastStudio = () => {
  return (
    <Section id="podcast" className="bg-brand-dark text-white rounded-3xl my-12 mx-4 md:mx-8 max-w-[calc(100%-2rem)] md:max-w-[calc(100%-4rem)] overflow-hidden !px-0 !py-0">
      <div className="grid lg:grid-cols-2">
        <div className="p-12 md:p-20 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-brand-sand mb-6">
            <Mic size={24} />
            <span className="uppercase tracking-widest font-bold text-sm">HubStation Audio</span>
          </div>
          
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Record your voice. <br/> 
            <span className="text-brand-sand">Share your story.</span>
          </h2>
          
          <p className="text-gray-400 text-lg mb-8">
            Professional grade Shure microphones, acoustic treatment, and a mixing station ready for your next episode.
          </p>
          
          {/* Audio Visualizer Dummy */}
          <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-4 mb-8 border border-white/10 backdrop-blur">
            <button className="w-12 h-12 bg-brand-terra rounded-full flex items-center justify-center hover:scale-105 transition-transform">
              <Play size={20} fill="white" className="ml-1" />
            </button>
            <div className="flex items-center gap-1 h-8 flex-1">
               {[...Array(20)].map((_, i) => (
                 <div 
                  key={i} 
                  className="w-1 bg-brand-sand rounded-full animate-pulse"
                  style={{ 
                    height: `${Math.max(20, Math.random() * 100)}%`,
                    animationDelay: `${i * 0.1}s` 
                  }}
                 ></div>
               ))}
            </div>
            <span className="text-xs font-mono text-brand-sand">02:14</span>
          </div>
        </div>
        
        <div className="h-full min-h-[400px] relative">
           <img 
             src="https://picsum.photos/800/800?random=200" 
             alt="Podcast equipment" 
             className="absolute inset-0 w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-l from-transparent to-brand-dark/90 lg:bg-gradient-to-r"></div>
        </div>
      </div>
    </Section>
  );
};