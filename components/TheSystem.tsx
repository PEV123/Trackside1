import React from 'react';
import { Target, TrendingUp, Shield } from 'lucide-react';
import { Button } from './Button';

export const TheSystem: React.FC = () => {
  return (
    <section id="system" className="py-24 bg-white">
      <div className="container mx-auto px-4 text-center max-w-6xl">
        <h2 className="font-heading text-4xl md:text-5xl font-black text-racing-dark mb-4">
          THE POWER OF <span className="text-racing-accent">3</span>
        </h2>
        <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto">
          We provide 3 premium selections daily. Here is precisely how you maximize profit using our proven staking plan.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Card 1 */}
          <div className="group relative p-8 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-left h-full flex flex-col justify-end min-h-[400px]">
            <div className="absolute inset-0 z-0">
              {/* UK Racing: Jumping a fence */}
              <img 
                src="https://images.unsplash.com/photo-1551516594-689937869644?q=80&w=2070&auto=format&fit=crop" 
                alt="UK Jump Racing" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-racing-dark/60 via-racing-dark/70 to-racing-dark/95"></div>
            </div>
            
            <div className="relative z-10">
              <div className="bg-racing-gold/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-racing-gold/30 backdrop-blur-sm">
                <Target className="w-8 h-8 text-racing-gold" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3 text-white">1. The Win Singles</h3>
              <p className="text-gray-200 leading-relaxed">
                We back each of our 3 selections to win outright. These are high-confidence picks with solid value, designed to build your bankroll steadily.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative p-8 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-left h-full flex flex-col justify-end min-h-[400px]">
            <div className="absolute inset-0 z-0">
              {/* UK Racing: Pack on Turf */}
              <img 
                src="https://images.unsplash.com/photo-1598556613614-15cb926a6411?q=80&w=2070&auto=format&fit=crop" 
                alt="Turf Racing Pack" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-racing-dark/60 via-racing-dark/70 to-racing-dark/95"></div>
            </div>

            <div className="relative z-10">
               <div className="bg-racing-gold/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-racing-gold/30 backdrop-blur-sm">
                <TrendingUp className="w-8 h-8 text-racing-gold" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3 text-white">2. The Win Treble</h3>
              <p className="text-gray-200 leading-relaxed">
                <span className="font-bold text-racing-gold">The Jackpot Maker.</span> We combine all 3 selections into a win accumulator. Small stakes, massive returns when the stars align.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative p-8 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-left h-full flex flex-col justify-end min-h-[400px]">
            <div className="absolute inset-0 z-0">
              {/* UK Racing: Finish line or Paddock vibes */}
              <img 
                src="https://images.unsplash.com/photo-1629220796858-8b2d74440f6f?q=80&w=2070&auto=format&fit=crop" 
                alt="Racing Action" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-racing-dark/60 via-racing-dark/70 to-racing-dark/95"></div>
            </div>

            <div className="relative z-10">
               <div className="bg-racing-gold/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-racing-gold/30 backdrop-blur-sm">
                <Shield className="w-8 h-8 text-racing-gold" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3 text-white">3. The Place Treble</h3>
              <p className="text-gray-200 leading-relaxed">
                Our safety net. We back all 3 to simply finish in the places. This high-strike-rate strategy keeps the cash flow positive during variance.
              </p>
            </div>
          </div>
        </div>

        <a href="#pricing">
          <Button variant="primary" className="px-12 py-4 shadow-xl text-xl">
            Join The Winning Team Now
          </Button>
        </a>
      </div>
    </section>
  );
};