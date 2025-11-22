import React from 'react';
import { Award } from 'lucide-react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 font-heading font-black tracking-tight ${className}`}>
      <div className="bg-racing-gold p-1.5 rounded-md">
        <Award className="w-6 h-6 text-racing-dark" />
      </div>
      <span className="text-xl md:text-2xl uppercase italic">
        Trackside<span className="text-racing-gold">Treble</span>
      </span>
    </div>
  );
};