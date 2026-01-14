import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import Epidemiology from './components/Epidemiology';
import Diagnosis from './components/Diagnosis';
import Treatment from './components/Treatment';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-stone-700 antialiased">
      <Navigation />
      <main>
        <Hero />
        <Calculator />
        <Epidemiology />
        <Diagnosis />
        <Treatment />
      </main>
      <Footer />
    </div>
  );
};

export default App;