
import React from 'react';
import { MessageCircle, Instagram, Mail, Phone, Code, Database } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-32 bg-transparent border-t border-white/5 relative overflow-hidden">
      {/* Background Decorative Shapes */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/[0.01] rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-neutral-900/40 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Decorative Icons in the background */}
      <Code className="absolute top-20 right-[15%] w-24 h-24 text-white/[0.02] rotate-12 pointer-events-none" />
      <Database className="absolute bottom-10 left-[10%] w-32 h-32 text-white/[0.01] -rotate-12 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 leading-none">
              Inovação através da <br/> <span className="gradient-text">dedicação.</span>
            </h2>
            <p className="text-xl text-neutral-400 font-light mb-12 max-w-md">
              A tecnologia existe para servir ao seu propósito. Estou pronto para adaptar as melhores ferramentas para o seu sucesso.
            </p>
            
            <div className="space-y-6">
              <a 
                href={`mailto:${CONTACT_INFO.email}`} 
                className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors group w-fit"
              >
                <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center group-hover:border-white/20 transition-all">
                  <Mail size={18} />
                </div>
                <span className="text-lg font-medium tracking-tight underline underline-offset-4 decoration-white/10 group-hover:decoration-white/40">{CONTACT_INFO.email}</span>
              </a>
              <div className="flex items-center gap-4 text-neutral-400">
                <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center">
                  <Phone size={18} />
                </div>
                <span className="text-lg font-medium tracking-tight">{CONTACT_INFO.phone}</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 md:p-16 rounded-[40px] border border-white/10 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <h4 className="text-2xl font-bold mb-8 tracking-tight italic text-neutral-300 relative z-10">
              "Qualidade não é um ato, é um hábito. Dedicação total ao seu projeto."
            </h4>
            
            <div className="space-y-4 relative z-10">
              <a 
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-white text-black py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-all shadow-xl shadow-white/5"
              >
                <MessageCircle size={22} className="text-green-600" />
                Conversar pelo WhatsApp
              </a>
              <a 
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-neutral-900 border border-white/5 text-white py-5 rounded-2xl font-bold text-lg hover:bg-neutral-800 transition-all"
              >
                <Instagram size={22} className="text-pink-500" />
                Siga no Instagram
              </a>
            </div>
            
            <div className="mt-12 text-[10px] uppercase tracking-[0.4em] text-neutral-600 relative z-10">
              C&C Craft • Qualidade Comprovada
            </div>
          </div>

        </div>
        
        <div className="mt-40 text-center text-xs text-neutral-700 tracking-[0.2em] uppercase">
          © {new Date().getFullYear()} C&C Craft. Tecnologia sob medida.
        </div>
      </div>
    </section>
  );
};

export default Contact;
