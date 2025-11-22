import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  pulse?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  pulse = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-8 py-4 font-heading font-bold text-lg uppercase tracking-wide transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 rounded-lg shadow-lg";
  
  const variants = {
    primary: "bg-gradient-to-r from-racing-gold to-racing-accent text-white hover:shadow-racing-gold/50 border-b-4 border-racing-accent hover:brightness-110",
    secondary: "bg-white text-racing-dark border-2 border-racing-dark hover:bg-gray-50",
    outline: "border-2 border-white text-white hover:bg-white/10",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const pulseClass = pulse ? "animate-pulse" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${pulseClass} ${className}`}
      {...props}
    >
      {children}
      <ArrowRight className="w-5 h-5" />
    </button>
  );
};