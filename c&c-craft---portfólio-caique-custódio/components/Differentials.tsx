
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DIFFERENTIALS } from '../constants';

const Differentials: React.FC = () => {
  return (
    <section className="py-24 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-500 mb-4">Diferenciais</h2>
            <h3 className="text-4xl font-bold mb-8 tracking-tight">O que faz a C&C Craft única no mercado?</h3>
            <p className="text-neutral-400 mb-10 text-lg leading-relaxed">
              Foco total em transparência e qualidade técnica. Aqui você não contrata um executor de tarefas, mas sim um parceiro estratégico para o seu projeto digital.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIFFERENTIALS.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-neutral-200">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-neutral-900 rounded-[40px] p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-neutral-800 font-bold text-8xl pointer-events-none select-none">C&C</div>
            <blockquote className="relative z-10">
              <p className="text-2xl font-light italic leading-relaxed text-neutral-300">
                "Qualidade de código e usabilidade não são opcionais, são os pilares de qualquer sistema que pretenda durar."
              </p>
              <footer className="mt-8">
                <div className="text-lg font-bold">Caique Custódio</div>
                <div className="text-sm text-neutral-500 uppercase tracking-widest">Founder & Developer</div>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
