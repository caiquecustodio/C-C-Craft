
import React from 'react';
import { 
  Globe, 
  Briefcase, 
  Utensils, 
  Settings, 
  Smartphone, 
  Cpu 
} from 'lucide-react';
import { SERVICES } from '../constants';

const ICON_MAP: Record<string, any> = {
  Globe,
  Briefcase,
  Utensils,
  Settings,
  Smartphone,
  Cpu
};

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-500 mb-4">Especialidades</h2>
          <h3 className="text-4xl font-bold tracking-tight">Serviços Disponíveis</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.icon];
            return (
              <div 
                key={service.id} 
                className="glass-card p-8 rounded-3xl hover:bg-white/5 transition-all duration-500 border border-white/5 group"
              >
                <div className="w-14 h-14 bg-neutral-900 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-500">
                  <IconComponent className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                <p className="text-neutral-400 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
