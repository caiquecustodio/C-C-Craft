
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-32 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-4">
             <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">About me</h2>
             <div className="h-1 w-12 bg-white mb-8"></div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xl md:text-2xl text-neutral-400 font-light leading-relaxed mb-12">
              Acredito que a tecnologia existe para se <span className="text-white">adaptar ao que você precisa</span>. Começando com força total, meu foco é entregar qualidade superior e dedicação em cada linha de código. 
            </p>
            <p className="text-lg text-neutral-500 font-light leading-relaxed mb-16">
              Cada desafio é uma oportunidade de inovação. Não busco apenas entregar um site, mas sim uma ferramenta que potencialize seu objetivo, com design funcional e código de alta performance.
            </p>

            {/* Stats inspirados na imagem de referência */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 lg:gap-20 pt-12 border-t border-white/5">
              <div>
                <div className="text-5xl font-extrabold mb-2 tracking-tighter">100%</div>
                <div className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-bold">Dedicação</div>
              </div>
              <div>
                <div className="text-5xl font-extrabold mb-2 tracking-tighter">Real</div>
                <div className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-bold">Qualidade</div>
              </div>
              <div>
                <div className="text-5xl font-extrabold mb-2 tracking-tighter">3+</div>
                <div className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-bold">Projetos Ativos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
