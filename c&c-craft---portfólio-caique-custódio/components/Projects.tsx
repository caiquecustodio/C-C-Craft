
import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projetos" className="py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h3 className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-6">Projects</h3>
          <p className="text-neutral-500 max-w-xl mx-auto font-light text-lg">
            Projetos reais desenvolvidos com foco em performance e experiência do usuário.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-8 aspect-video border border-white/5">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white text-black p-4 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                   >
                     <ArrowUpRight size={24} />
                   </a>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-600 mb-2">
                    {project.category}
                  </div>
                  <h4 className="text-2xl font-bold mb-3 tracking-tight">{project.title}</h4>
                  <p className="text-neutral-500 text-sm leading-relaxed max-w-sm mb-4">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
