import React, { useState, useEffect } from 'react';
import { Menu, X, Box } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { Button } from './ui/Button';
import { cn } from '../utils/cn';

interface HeaderProps {
  onBookNow: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookNow }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'py-4' : 'py-6'
      )}
    >
      <div className={cn(
        'mx-auto max-w-7xl px-6 rounded-full transition-all duration-300 flex items-center justify-between',
        isScrolled ? 'glass-panel shadow-glass py-3' : 'bg-transparent'
      )}>
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-brand-olive p-2 rounded-lg text-white group-hover:rotate-12 transition-transform duration-300">
            <Box size={24} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl tracking-tight text-brand-dark">HUBSTATION</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-sm font-medium text-gray-600 hover:text-brand-terra transition-colors font-sans"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button size="sm" onClick={onBookNow}>Book a Tour</Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        'fixed inset-0 z-[-1] bg-brand-cream/95 backdrop-blur-xl transition-transform duration-500 flex flex-col items-center justify-center gap-8 md:hidden',
        isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
      )}>
        {NAV_LINKS.map((link) => (
          <a 
            key={link.label} 
            href={link.href} 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-heading font-semibold text-brand-dark hover:text-brand-terra"
          >
            {link.label}
          </a>
        ))}
        <Button onClick={() => {
          setIsMobileMenuOpen(false);
          onBookNow();
        }}>
          Book a Tour
        </Button>
      </div>
    </header>
  );
};