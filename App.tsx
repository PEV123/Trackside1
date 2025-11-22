import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSolution } from './components/ProblemSolution';
import { TheSystem } from './components/TheSystem';
import { Results } from './components/Results';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { FAQ } from './components/FAQ';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-racing-gold selection:text-racing-dark">
      <Navbar />
      <Hero />
      <ProblemSolution />
      <TheSystem />
      <Results />
      <FAQ />
      <Pricing />
      <Footer />
    </div>
  );
}

export default App;