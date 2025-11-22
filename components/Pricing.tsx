import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Check, Timer } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set the deadline to 8 days from now
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 8);
    const deadlineTime = deadline.getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = deadlineTime - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-gray-200" id="pricing">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="text-center mb-8">
          <h2 className="font-heading text-4xl font-black text-racing-dark mb-4">
            Join The Inner Circle
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Secure your spot for the next 7 days completely free.
          </p>

          {/* COUNTDOWN TIMER BLOCK */}
          <div className="bg-racing-gold text-racing-dark py-4 px-4 md:px-8 rounded-lg shadow-xl border-b-4 border-racing-accent inline-block transform -skew-x-2 mx-auto">
            <div className="flex items-center justify-center gap-3 md:gap-6">
              <div className="flex items-center gap-2">
                <Timer className="w-5 h-5 md:w-6 md:h-6 animate-pulse flex-shrink-0" />
                <span className="font-bold uppercase tracking-wider text-xs sm:text-sm md:text-lg whitespace-nowrap">Free Joining Offer Ends:</span>
              </div>
              <div className="font-mono text-lg sm:text-xl md:text-3xl font-black tracking-widest tabular-nums whitespace-nowrap">
                 {String(timeLeft.days).padStart(2, '0')}d {String(timeLeft.hours).padStart(2, '0')}h {String(timeLeft.minutes).padStart(2, '0')}m
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-racing-gold relative mt-8">
          
          {/* Most Popular Badge */}
          <div className="absolute top-0 right-0 bg-racing-gold text-racing-dark font-bold px-6 py-2 rounded-bl-xl z-10">
            MOST POPULAR
          </div>

          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-gray-100 pb-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Monthly VIP Access</h3>
                <p className="text-gray-500 mt-1">Full access to Trackside Treble Daily Selections</p>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-gray-400 line-through text-lg">£49/mo</div>
                <div className="text-4xl font-black text-racing-dark">£0<span className="text-lg font-medium text-gray-500">/first 7 days</span></div>
                <div className="text-sm text-racing-accent font-bold mt-1">then just £29/mo</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                  <span className="font-medium text-gray-700">3 Premium Tips Daily (9am)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                  <span className="font-medium text-gray-700">Full Paddock Analysis Write-ups</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                  <span className="font-medium text-gray-700">Staking Plan Guidance</span>
                </li>
              </ul>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                  <span className="font-medium text-gray-700">Win, Place & Treble Strategies</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                  <span className="font-medium text-gray-700">Cancel Anytime (1-Click)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                  <span className="font-medium text-gray-700">Priority Support</span>
                </li>
              </ul>
            </div>

            <div className="text-center space-y-4">
              <Button variant="primary" fullWidth className="text-xl py-6 shadow-xl hover:shadow-2xl" pulse>
                Activate My 7-Day FREE Trial
              </Button>
              <p className="text-sm text-gray-400">
                <span className="text-racing-dark font-bold">100% Risk-Free:</span> You will not be charged if you cancel before the trial ends.
              </p>
            </div>
          </div>
          
          <div className="bg-gray-50 px-8 py-4 text-center border-t border-gray-100">
             <p className="text-sm text-gray-500">Join 12,400+ UK Punters winning with Trackside Treble today.</p>
          </div>
        </div>
      </div>
    </section>
  );
};