import React from 'react';
import { Button } from './Button';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center bg-racing-dark overflow-hidden clip-path-slant pb-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1612298237818-4752a3b4f3d4?q=80&w=2070&auto=format&fit=crop" 
          alt="Racehorses thundering down the track" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-racing-dark via-racing-dark/90 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-24 md:pt-32">
        <div className="max-w-2xl">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-racing-gold/20 border border-racing-gold/50 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-racing-gold" />
            <span className="text-racing-gold font-bold text-sm tracking-wide uppercase">UK's #1 Rated Trackside Intel</span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-5xl md:text-7xl font-black text-white leading-[0.9] mb-6 drop-shadow-xl">
            STOP GUESSING. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-racing-gold to-yellow-200">
              START WINNING.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-200 font-light mb-8 leading-relaxed max-w-lg">
            We don't use algorithms. We are <strong>at the paddock</strong>. 
            Get the 3 daily selections the bookies pray you never find.
          </p>

          {/* Features List */}
          <div className="flex flex-col gap-3 mb-10 text-white">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-racing-gold w-6 h-6 flex-shrink-0" />
              <span className="text-lg font-medium">Daily Paddock Inspection (We see what cameras don't)</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-racing-gold w-6 h-6 flex-shrink-0" />
              <span className="text-lg font-medium">Simple Three Best Bets of the Day From Our Expert Track Teams</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-racing-gold w-6 h-6 flex-shrink-0" />
              <span className="text-lg font-medium">Proven "Win, Place, Treble" Strategy</span>
            </div>
          </div>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#pricing" className="w-full sm:w-auto">
              <Button variant="primary" fullWidth pulse className="shadow-racing-gold/20 shadow-2xl">
                Start 7-Day FREE Trial
              </Button>
            </a>
          </div>
          
          <p className="mt-4 text-gray-500 text-xs uppercase tracking-widest">
            No credit card required for sign up • Cancel Anytime
          </p>
        </div>
      </div>
    </section>
  );
};