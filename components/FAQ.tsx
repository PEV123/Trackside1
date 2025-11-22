import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    question: "Do I need a large bankroll to start?",
    answer: "Not at all. Our system is based on a points staking plan. Whether you are betting £5 per point or £500 per point, the ROI percentage remains the same. We recommend a starting bank of 50 points."
  },
  {
    question: "When are the selections sent?",
    answer: "Selections are released daily at 11:00 AM UK time via email and can also be viewed in your member dashboard. This gives you plenty of time to place bets before the first race."
  },
  {
    question: "Who is behind Trackside Treble?",
    answer: "The trusted team and connections of Betinfo24.co.uk have come together to provide this quality product."
  },
  {
    question: "Why 'Trackside' intel?",
    answer: "We use our team of trackside experts to bring you three exceptional quality selections every day! Statistics only tell half the story. Horses are living animals. We have spotters at major UK meetings identifying physical cues—sweating, gait, temperament—that data cannot capture. This is our edge."
  },
  {
    question: "Do you track your results?",
    answer: "Yes. Every single tip is recorded and verified. We provide a full transparency spreadsheet to all members showing profit/loss for Win, Place, and Treble bets."
  },
  {
    question: "Do you have a Money Back Guarantee?",
    answer: "Yes, we offer a 30 Day Money Back Guarantee if our selections are not in profit over that period."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-black text-racing-dark mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know before joining the team.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-xl transition-all duration-300 ${
                openIndex === index ? 'border-racing-gold shadow-md bg-gray-50' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-heading font-bold text-lg text-racing-dark pr-8">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-racing-gold flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};