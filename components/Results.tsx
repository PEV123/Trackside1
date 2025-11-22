import React from 'react';
import { TrendingUp, Percent, Banknote, Calendar } from 'lucide-react';

const RECENT_RESULTS = [
  {
    type: 'single',
    date: '20 Nov 2025',
    context: 'Newcastle 16:10',
    selection: 'American Flight',
    result: 'WON at 3/1'
  },
  {
    type: 'single',
    date: '21 Nov 2025',
    context: 'Southwell 18:00',
    selection: 'Domina Ignis',
    result: 'WON at 7/1'
  },
  {
    type: 'treble',
    date: '22 Nov 2025',
    context: 'TREBLE WINNER',
    selection: ['Wodhooh', 'Grey Dawning', 'Kabral Du Mathan'],
    result: 'ALL WON - TREBLE PAID 8/1'
  }
];

export const Results: React.FC = () => {
  return (
    <section id="results" className="relative py-20 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1543739493-5279a240351d?q=80&w=2069&auto=format&fit=crop" 
          alt="Racecourse crowd atmosphere" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-racing-dark/90"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Results Ticker Title */}
        <div className="text-center mb-10">
          <span className="bg-racing-gold text-racing-dark font-bold px-3 py-1 rounded text-xs uppercase tracking-widest">
            Latest Trackside Results
          </span>
        </div>

        {/* Dynamic Display of recent winners */}
        <div className="flex flex-wrap justify-center gap-6 mb-20 items-stretch">
          {RECENT_RESULTS.map((item, idx) => (
            <div 
              key={idx} 
              className={`backdrop-blur-sm border px-6 py-6 rounded-xl text-center flex flex-col justify-center shadow-lg transition-transform hover:-translate-y-1 ${
                Array.isArray(item.selection) 
                  ? 'bg-racing-gold/10 border-racing-gold min-w-[300px]' 
                  : 'bg-white/5 border-white/10 min-w-[260px]'
              }`}
            >
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center justify-center gap-2">
                 <Calendar className="w-3 h-3" /> {item.date}
              </div>
              
              <div className={`font-bold text-sm uppercase tracking-wide mb-3 ${Array.isArray(item.selection) ? 'text-racing-gold' : 'text-racing-gold'}`}>
                {item.context}
              </div>

              {Array.isArray(item.selection) ? (
                 <div className="space-y-1 mb-4 py-2 border-t border-b border-white/10">
                    {item.selection.map((horse, i) => (
                        <div key={i} className="text-white font-bold text-lg leading-tight">{horse}</div>
                    ))}
                 </div>
              ) : (
                 <div className="text-white font-black text-2xl mb-2">{item.selection}</div>
              )}
              
              <div className={`text-sm font-bold uppercase tracking-widest py-1 px-3 rounded-full inline-block mx-auto ${
                Array.isArray(item.selection) 
                  ? 'bg-racing-gold text-racing-dark shadow-lg shadow-racing-gold/20' 
                  : 'bg-green-500/20 text-green-400 border border-green-500/30'
              }`}>
                {item.result}
              </div>
            </div>
          ))}
        </div>

        {/* Performance Stats */}
        <h2 className="font-heading text-3xl md:text-5xl font-black text-center mb-12 drop-shadow-xl">
          THE NUMBERS <span className="text-racing-gold">DO NOT LIE</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Box 1: ROI */}
          <div className="group relative bg-gradient-to-b from-white/10 to-transparent backdrop-blur-md border border-racing-gold/30 p-10 rounded-3xl text-center transform hover:-translate-y-2 transition-all duration-300 shadow-2xl hover:shadow-racing-gold/20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-racing-dark border border-racing-gold p-3 rounded-full">
              <TrendingUp className="w-8 h-8 text-racing-gold" />
            </div>
            <div className="mt-4">
              <div className="text-5xl md:text-6xl font-heading font-black text-racing-gold mb-2 tracking-tighter">
                21.3%
              </div>
              <div className="text-white font-bold uppercase tracking-widest text-sm md:text-base">
                Return on Investment
              </div>
              <p className="text-gray-400 text-sm mt-4 border-t border-white/10 pt-4">
                Consistent long-term growth beating market averages.
              </p>
            </div>
          </div>

          {/* Box 2: Strike Rate */}
          <div className="group relative bg-gradient-to-b from-white/10 to-transparent backdrop-blur-md border border-racing-gold/30 p-10 rounded-3xl text-center transform hover:-translate-y-2 transition-all duration-300 shadow-2xl hover:shadow-racing-gold/20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-racing-dark border border-racing-gold p-3 rounded-full">
              <Percent className="w-8 h-8 text-racing-gold" />
            </div>
            <div className="mt-4">
              <div className="text-5xl md:text-6xl font-heading font-black text-racing-gold mb-2 tracking-tighter">
                24.6%
              </div>
              <div className="text-white font-bold uppercase tracking-widest text-sm md:text-base">
                Win Strike Rate
              </div>
              <p className="text-gray-400 text-sm mt-4 border-t border-white/10 pt-4">
                High frequency winners keeping your bankroll moving.
              </p>
            </div>
          </div>

          {/* Box 3: Monthly Profit */}
          <div className="group relative bg-gradient-to-b from-white/10 to-transparent backdrop-blur-md border border-racing-gold/30 p-10 rounded-3xl text-center transform hover:-translate-y-2 transition-all duration-300 shadow-2xl hover:shadow-racing-gold/20">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-racing-dark border border-racing-gold p-3 rounded-full">
              <Banknote className="w-8 h-8 text-racing-gold" />
            </div>
            <div className="mt-4">
              <div className="text-5xl md:text-6xl font-heading font-black text-racing-gold mb-2 tracking-tighter">
                £2,055
              </div>
              <div className="text-white font-bold uppercase tracking-widest text-sm md:text-base">
                Avg Monthly Profit
              </div>
              <p className="text-gray-400 text-sm mt-4 border-t border-white/10 pt-4">
                Based on £50 per point stakes over the last 12 months.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};