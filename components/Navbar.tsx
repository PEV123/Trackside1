import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = isScrolled 
    ? "bg-racing-dark/95 backdrop-blur-sm shadow-lg py-3" 
    : "bg-transparent py-5";

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo(0,0); }}>
          <Logo className="text-white" />
        </a>

        <div className="flex items-center">
          <a href="#pricing">
            <Button variant="primary" className="px-5 py-2 text-xs sm:text-sm md:px-6 md:py-2.5 md:text-sm shadow-lg shadow-racing-gold/20 whitespace-nowrap">
              Free Trial
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
};