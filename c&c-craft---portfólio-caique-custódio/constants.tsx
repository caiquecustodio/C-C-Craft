
import React from 'react';
import { 
  Globe, 
  Briefcase, 
  Utensils, 
  Settings, 
  Smartphone, 
  Cpu 
} from 'lucide-react';
import { Project, Service, Differential } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'jarbas',
    title: 'Jarbas Coquetéis',
    category: 'Portfólio / Institucional',
    description: 'Site institucional elegante para apresentação de serviços de coquetelaria.',
    link: 'https://jarbas-coquiteis.vercel.app/',
    image: 'https://raw.githubusercontent.com/caiquecustodio/jarbas-coquiteis/refs/heads/main/fotos/logo.jpg'
  },
  {
    id: 'foco',
    title: 'Foco Total',
    category: 'Aplicação PWA',
    description: 'App de estudos e produtividade focado em organização pessoal e performance.',
    link: 'https://foco-total.vercel.app/',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'rei',
    title: 'Rei da Mesa',
    category: 'Sistema Web de Gestão',
    description: 'Gerenciador completo para competições de Ping-Pong e ranking de jogadores.',
    link: 'https://reidamesa.vercel.app/',
    image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'custom',
    title: 'Sistemas Personalizados',
    category: 'Sistemas Internos & Automação',
    description: 'Desenvolvimento de dashboards, robôs e automações sob demanda para empresas.',
    link: '#contato',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?auto=format&fit=crop&q=80&w=800'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Sites de Apresentação',
    icon: 'Globe',
    description: 'Websites institucionais modernos que capturam a essência da sua marca.'
  },
  {
    id: 's2',
    title: 'Portfólios Profissionais',
    icon: 'Briefcase',
    description: 'Destaque seus melhores trabalhos com uma vitrine digital de alto nível.'
  },
  {
    id: 's3',
    title: 'Cardápios Digitais (QR)',
    icon: 'Utensils',
    description: 'Soluções ágeis para restaurantes com integração de pedidos e QR Code.'
  },
  {
    id: 's4',
    title: 'Sistemas Web sob Medida',
    icon: 'Settings',
    description: 'Gestão, CRMs e plataformas exclusivas para a necessidade do seu negócio.'
  },
  {
    id: 's5',
    title: 'Aplicações PWA',
    icon: 'Smartphone',
    description: 'Apps instaláveis que funcionam offline e oferecem experiência nativa.'
  },
  {
    id: 's6',
    title: 'Automação & Bots',
    icon: 'Cpu',
    description: 'Integrações inteligentes e automação de processos com Python e JS.'
  }
];

export const DIFFERENTIALS: Differential[] = [
  { id: 'd1', label: 'Projetos reais e publicados' },
  { id: 'd2', label: 'Dedicação total a cada detalhe' },
  { id: 'd3', label: 'Soluções que se adaptam a você' },
  { id: 'd4', label: 'Qualidade técnica comprovada' },
  { id: 'd5', label: 'Design funcional e inovador' },
  { id: 'd6', label: 'Contato direto e transparente' }
];

export const CONTACT_INFO = {
  phone: '+55 85 8854-0125',
  whatsappUrl: 'https://wa.me/558588540125',
  instagramUrl: 'https://www.instagram.com/caiquecustodiob/',
  email: 'caiquecustodiob@gmail.com'
};
