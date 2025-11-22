import React from 'react';
import { XCircle, CheckCircle } from 'lucide-react';
import { Button } from './Button';

export const ProblemSolution: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-stretch mb-12">
          
          {/* The Problem */}
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border-l-8 border-red-500 relative">
            <div className="absolute -top-6 left-8 bg-red-600 text-white px-4 py-1 font-heading font-bold uppercase tracking-wider text-sm rounded shadow">
              The Reality
            </div>
            <h3 className="font-heading text-3xl font-bold text-gray-900 mb-6">
              Why 98% of Punters <br />
              <span className="text-red-600 underline decoration-4 decoration-red-200">Lose Money</span>
            </h3>
            <ul className="space-y-4 relative z-10">
              <li className="flex items-start gap-3">
                <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <p className="text-gray-700">Relying on "gut feeling" or outdated newspaper stats.</p>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <p className="text-gray-700">Betting on short-priced favourites with zero value.</p>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <p className="text-gray-700">Blindly following the crowd (The "Sheep" Mentality).</p>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <p className="text-gray-700 italic">Result: The Bookie keeps your cash. Again.</p>
              </li>
            </ul>
          </div>

          {/* The Solution */}
          <div className="bg-racing-dark p-8 md:p-12 rounded-2xl shadow-2xl border-l-8 border-racing-gold relative transform md:scale-105 z-10 overflow-hidden group">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1599462388177-41094fb364b6?q=80&w=2070&auto=format&fit=crop" 
                alt="Racehorses in motion" 
                className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-racing-dark via-racing-dark/90 to-racing-dark/80"></div>
            </div>

             <div className="absolute -top-6 left-8 bg-racing-gold text-racing-dark px-4 py-1 font-heading font-bold uppercase tracking-wider text-sm rounded shadow z-20">
              The Trackside Edge
            </div>
            <div className="relative z-10">
              <h3 className="font-heading text-3xl font-bold text-white mb-6">
                How Trackside Treble <br />
                <span className="text-racing-gold underline decoration-4 decoration-white/20">Changes The Game</span>
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-racing-gold flex-shrink-0 mt-1" />
                  <p className="text-gray-200">
                    <span className="text-white font-bold">Eyes on the Horse:</span> Our trackside experts monitor morning trackwork and stay connected to stable insiders, giving you the edge you need to profit.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-racing-gold flex-shrink-0 mt-1" />
                  <p className="text-gray-200">
                    <span className="text-white font-bold">Insider Whispers:</span> We hear what the trainers say when the cameras are off.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-racing-gold flex-shrink-0 mt-1" />
                  <p className="text-gray-200">
                    <span className="text-white font-bold">Disciplined System:</span> Only 3 quality bets per day. No scattergun approach.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
           <a href="#pricing">
             <Button variant="primary" className="px-10 py-4 text-lg">
               Start Your Winning Streak Today
             </Button>
           </a>
        </div>
      </div>
    </section>
  );
};