import React from 'react';
import { cn } from '../../utils/cn';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  dark?: boolean;
}

export const Section: React.FC<SectionProps> = ({ id, className, children, dark }) => {
  return (
    <section 
      id={id} 
      className={cn(
        'py-20 md:py-32 px-4 md:px-8 relative overflow-hidden', 
        dark ? 'bg-white' : 'bg-transparent',
        className
      )}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {children}
      </div>
    </section>
  );
};