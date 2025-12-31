
import React from 'react';
import { ArrowRight, MessageCircle, Code2 } from 'lucide-react';

const PythonIcon = () => (
  <svg viewBox="0 0 24 24" className="w-12 h-12 text-blue-400 opacity-20" fill="currentColor">
    <path d="M14.25.3a1.25 1.25 0 0 0-1.25 1.25v2.5h2.5V1.55A1.25 1.25 0 0 0 14.25.3zM14.25 21a1.25 1.25 0 0 0 1.25-1.25v-2.5h-2.5v2.5A1.25 1.25 0 0 0 14.25 21zM9.75 3a1.25 1.25 0 0 0-1.25 1.25v2.5h2.5V4.25A1.25 1.25 0 0 0 9.75 3zM9.75 23.7a1.25 1.25 0 0 0 1.25-1.25v-2.5h-2.5v2.5A1.25 1.25 0 0 0 9.75 23.7zM4.25 8.25A1.25 1.25 0 0 0 3 9.5v2.5h2.5V9.5a1.25 1.25 0 0 0-1.25-1.25zM21 9.75a1.25 1.25 0 0 0-1.25-1.25h-2.5v2.5h2.5A1.25 1.25 0 0 0 21 9.75zM3 14.25a1.25 1.25 0 0 0 1.25 1.25h2.5v-2.5h-2.5A1.25 1.25 0 0 0 3 14.25zM19.75 15.75A1.25 1.25 0 0 0 21 14.5v-2.5h-2.5v2.5a1.25 1.25 0 0 0 1.25 1.25z" />
    <path d="M11.97 5.99c-1.1 0-2.07.71-2.39 1.65-.06.16-.04.35.07.48s.29.19.46.16c.39-.08.79-.12 1.18-.12 2.03 0 3.68 1.65 3.68 3.68 0 .4-.04.79-.12 1.18-.03.17.03.35.16.46s.32.13.48.07c.94-.32 1.65-1.29 1.65-2.39 0-2.03-1.65-3.68-3.68-3.68-1.46 0-2.73.86-3.32 2.11M12.03 18.01c1.1 0 2.07-.71 2.39-1.65.06-.16.04-.35-.07-.48s-.29-.19-.46-.16c-.39.08-.79.12-1.18.12-2.03 0-3.68-1.65-3.68-3.68 0-.4.04-.79.12-1.18.03-.17-.03-.35-.16-.46s-.32-.13-.48-.07c-.94.32-1.65 1.29-1.65 2.39 0 2.03 1.65 3.68 3.68 3.68 1.46 0 2.73-.86 3.32-2.11" />
  </svg>
);

const JSIcon = () => (
  <svg viewBox="0 0 24 24" className="w-12 h-12 text-yellow-500 opacity-20" fill="currentColor">
    <path d="M0 0h24v24H0V0zm22.034 18.268c-.175-1.095-.888-2.015-3.003-2.873-.738-.345-1.752-.55-1.752-1.12 0-.509.63-.738 1.22-.738 1.176 0 1.907.51 2.391 1.425l1.625-1.016c-.84-1.317-2.035-1.888-3.921-1.888-2.478 0-4.041 1.342-4.041 3.367 0 2.514 2.35 3.1 3.922 3.843 1.396.544 2.133.94 2.133 1.703 0 .815-.982 1.258-2.266 1.258-1.908 0-2.6-.867-3.358-2.13l-1.731 1.052c1.042 1.834 2.134 2.784 5.062 2.784 3.794 0 4.312-2.31 4.312-3.873-.012-.045-.012-.086-.022-.127zM11.394 13.042H9.504V20.1c0 1.625-.052 3.199-2.233 3.199-1.396 0-2.134-.634-2.618-1.57l-1.714 1.016c.867 1.425 2.019 2.16 4.364 2.16 4.22 0 4.092-3.148 4.092-4.133V13.042z" />
  </svg>
);

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-28 lg:pt-20 overflow-hidden">
      {/* Decorative Technical Background */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-white/[0.02] border border-white/[0.05] rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Floating Icons */}
      <div className="absolute top-1/3 left-10 animate-bounce transition-all duration-1000">
        <PythonIcon />
      </div>
      <div className="absolute bottom-1/4 right-20 animate-pulse transition-all duration-700">
        <JSIcon />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-4 items-center">
        
        <div className="z-10 text-left">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-[1px] w-8 bg-white/20"></div>
            <span className="text-sm font-medium tracking-[0.2em] text-neutral-500 uppercase">
              Bem-vindo ao meu espaço
            </span>
          </div>
          
          <h2 className="text-xl md:text-2xl font-medium mb-2 text-neutral-300">
            Eu sou a <span className="text-white font-bold">C&C Craft</span>
          </h2>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 tracking-tighter leading-none">
            Software <br/> 
            <span className="gradient-text">Developer</span>
          </h1>
          
          <p className="text-lg md:text-xl text-neutral-500 mb-10 max-w-md font-light leading-relaxed">
            Inovação, dedicação e código de alta performance. Desenvolvo ferramentas que se adaptam perfeitamente à sua necessidade.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="#projetos" 
              className="bg-white text-black px-8 py-4 rounded-xl font-bold text-base hover:scale-105 transition-all shadow-xl shadow-white/5"
            >
              Meus Projetos
            </a>
            <a 
              href="https://wa.me/558588540125"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white/10 px-8 py-4 rounded-xl font-bold text-base hover:bg-white/5 transition-all group"
            >
              Falar agora
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] flex items-center justify-center">
            {/* Geometric Shapes */}
            <div className="absolute inset-0 rounded-full border border-white/5 animate-[pulse_4s_infinite]"></div>
            <div className="absolute inset-4 rounded-full border border-white/10"></div>
            <div className="absolute inset-12 rounded-full border border-white/5 rotate-45"></div>
            
            {/* Technical Patterns */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.03]" viewBox="0 0 100 100">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
            
            <div className="z-10 glass-card w-40 h-40 md:w-64 md:h-64 rounded-full flex flex-col items-center justify-center gap-4 border-white/20 shadow-2xl">
              <Code2 size={48} className="text-white/80" />
              <div className="text-center">
                <span className="block text-2xl font-bold tracking-tighter">C&C</span>
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 italic">Craft by Caique</span>
              </div>
            </div>
            
            <div className="absolute top-10 right-10 glass-card px-4 py-2 rounded-lg text-[10px] font-bold tracking-widest uppercase border-white/10">
              Adaptação
            </div>
            <div className="absolute bottom-20 left-0 glass-card px-4 py-2 rounded-lg text-[10px] font-bold tracking-widest uppercase border-white/10">
              Excelência
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-white/5 rounded-full blur-[150px] pointer-events-none"></div>
    </section>
  );
};

export default Hero;
