import React from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  children, 
  ...props 
}) => {
  
  const variants = {
    primary: 'bg-brand-terra text-white hover:bg-opacity-90 shadow-lg shadow-brand-terra/20',
    secondary: 'bg-brand-olive text-white hover:bg-opacity-90 shadow-lg shadow-brand-olive/20',
    outline: 'border-2 border-brand-terra text-brand-terra hover:bg-brand-terra hover:text-white',
    ghost: 'bg-transparent text-brand-dark hover:bg-brand-sand/10',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button 
      className={cn(
        'rounded-full font-heading font-medium transition-all duration-300 active:scale-95 disabled:opacity-50',
        variants[variant],
        sizes[size],
        fullWidth ? 'w-full' : '',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};