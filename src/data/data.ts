import type { Experience, Skill, Project } from '../types';

export const experiences: Experience[] = [
  {
    company: 'Compass UOL',
    role: 'Software Engineer',
    period: 'Agosto 2023 - Presente',
    description: 'Desenvolvi soluções estratégicas, incluindo uma plataforma de recrutamento que usa LLMs para ranquear candidatos automaticamente e um player de áudio para monitoramento. Atuei no frontend de painéis administrativos, liderando decisões de arquitetura e o desenvolvimento de novas features. Como Fullstack, sustentei um produto de gestão de contratos de investimento de alto valor, corrigindo bugs críticos em produção.',
    highlight: true,
    skills: ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'LLMs', 'REST API']
  },
  {
    company: 'Cointimes',
    role: 'Frontend Developer',
    period: 'Dezembro 2022 - Agosto 2023',
    description: 'Implementei a interface web completa da plataforma principal da empresa a partir dos layouts e do design system no Figma, com React e Next.js e foco em SEO. Integrei o frontend ao backend via GraphQL e APIs REST. Liderei, treinei e revisei o código da equipe de frontend, e participei das decisões técnicas do app mobile em Flutter e da extensão de navegador em TypeScript.',
    highlight: false,
    skills: ['React.js', 'Next.js', 'TypeScript', 'GraphQL', 'Flutter', 'SEO']
  },
  {
    company: 'Conexpay',
    role: 'Frontend Developer',
    period: 'Novembro 2019 - Novembro 2022',
    description: 'Responsável pelo desenvolvimento front-end das principais aplicações web e mobile da empresa. Criei do zero o aplicativo principal em React Native, conduzindo todo o processo: da coleta de requisitos à implementação em ReactJS e React Native, incluindo o deploy na AWS e a publicação nas lojas de aplicativos.',
    highlight: false,
    skills: ['React.js', 'React Native', 'JavaScript', 'AWS', 'SQL', 'Git']
  },
  {
    company: 'Sonepar',
    role: 'IT Helpdesk',
    period: 'Setembro 2017 - Novembro 2019',
    description: 'Monitorei e dei suporte a mais de 600 computadores, impressoras e à conexão de internet. Intermediava com fornecedores para resolver problemas técnicos e me deslocava para filiais em outras cidades quando havia demanda.',
    highlight: false,
    skills: ['Suporte técnico', 'Redes', 'Hardware']
  }
];

export const skills: Skill[] = [
  { name: 'React.js', level: 95, icon: '⚛️' },
  { name: 'React Native', level: 90, icon: '📱' },
  { name: 'TypeScript', level: 90, icon: '💙' },
  { name: 'JavaScript', level: 95, icon: '⚡' },
  { name: 'Next.js', level: 85, icon: '▲' },
  { name: 'HTML5 & CSS3', level: 90, icon: '🎨' },
  { name: 'API Rest', level: 80, icon: '🔌' },
  { name: 'Node.js', level: 75, icon: '🟢' },
  { name: 'GraphQL', level: 75, icon: '🔺' },
  { name: 'Flutter', level: 70, icon: '🎯' },
  { name: 'SQL', level: 70, icon: '🗄️' },
  { name: 'Git', level: 90, icon: '🔀' },
  { name: 'AWS', level: 75, icon: '☁️' },
  { name: 'Docker', level: 70, icon: '🐳' },
  { name: 'LLMs & GenAI', level: 75, icon: '🤖' }
];

export const projects: Project[] = [
  {
    name: 'Bolão Copa 2026',
    description: 'App completo de bolão para a Copa do Mundo 2026. Palpites em jogos, ranking entre participantes e painel de resultados em tempo real.',
    tech: ['React', 'TypeScript', 'Supabase'],
    github: 'https://github.com/IagoFreire/site/tree/main/src/bolao'
  },
  {
    name: 'TCG Pocket Decks',
    description: 'Sistema de sugestão de decks para Pokémon TCG Pocket usando IA. Recebe entrada do usuário e gera recomendações via Gemini API.',
    tech: ['TypeScript', 'Gemini AI', 'Vite'],
    github: 'https://github.com/IagoFreire/TCG-Pocket-Decks'
  },
  {
    name: 'Sistema de Eventos',
    description: 'Plataforma de inscrição para eventos com fluxo de pagamento completo via Mercado Pago (PIX e cartão). Gerencia inscritos, gera QR Code e emite ingressos digitais.',
    tech: ['TypeScript', 'React', 'Supabase', 'Mercado Pago'],
    github: 'https://github.com/IagoFreire/eventos'
  }
];
