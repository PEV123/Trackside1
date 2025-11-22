import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-gray-400 py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Logo className="text-white mb-4" />
            <p className="text-sm max-w-sm mb-6">
              Trackside Treble is the UK's premier horse racing information service. We provide detailed analysis based on physical inspections of horses in the paddock, offering a distinct advantage over form-only betting.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-racing-gold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-racing-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-racing-gold transition-colors">Gamble Aware</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-xs text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Trackside Treble. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-white/50">18+ Only. Please Gamble Responsibly.</span>
            <div className="flex gap-2">
               <div className="w-8 h-5 bg-white/10 rounded"></div>
               <div className="w-8 h-5 bg-white/10 rounded"></div>
               <div className="w-8 h-5 bg-white/10 rounded"></div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-[10px] text-gray-600 text-center max-w-4xl mx-auto">
          Disclaimer: Betting carries risk. Past performance is not indicative of future results. The information provided by Trackside Treble is for entertainment and informational purposes only. We do not accept liability for any financial loss.
        </div>
      </div>
    </footer>
  );
};