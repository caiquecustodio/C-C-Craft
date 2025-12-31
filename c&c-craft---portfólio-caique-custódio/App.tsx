
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Differentials from './components/Differentials';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-white selection:text-black overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Differentials />
        <Contact />
      </main>
      
      {/* Footer Branding */}
      <footer className="bg-black py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-lg font-bold">C&C Craft</span>
            <span className="text-[9px] uppercase tracking-widest text-neutral-600">by Caique Custódio</span>
          </div>
          <div className="text-xs text-neutral-600 font-medium">
            Desenvolvido com foco em alta performance e exclusividade.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
