import { Code2, Rocket, Terminal, Zap, MapPin, GraduationCap } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeader 
          icon={<Code2 />}
          title="Sobre Mim"
          subtitle="Software Engineer Fullstack em Limeira, São Paulo"
        />
        
        <div className="about-content">
          <div className="about-card">
            <Rocket className="about-icon" />
            <h3>IA & Produto</h3>
            <p>
              Integro LLMs em produtos reais, como uma plataforma de recrutamento com ranqueamento
              automático de candidatos, e lidero tecnicamente times de frontend.
            </p>
          </div>
          
          <div className="about-card">
            <Terminal className="about-icon" />
            <h3>Experiência Técnica</h3>
            <p>
              React, Next.js, React Native e TypeScript no frontend; Node.js, GraphQL, APIs REST
              e WebSocket no backend. Em projetos próprios, vou do app desktop (Electron) ao tempo real.
            </p>
          </div>
          
          <div className="about-card">
            <Zap className="about-icon" />
            <h3>Cloud & DevOps</h3>
            <p>
              AWS (EC2, RDS), Docker, Cloudflare, proxies reversos e deploy — incluindo este site,
              servido por um Cloudflare Tunnel.
            </p>
          </div>
        </div>
        
        <div className="about-info">
          <div className="info-item">
            <MapPin size={20} />
            <span>Limeira, São Paulo, Brasil</span>
          </div>
        </div>

        <div className="education-card">
          <div className="education-icon">
            <GraduationCap size={24} />
          </div>
          <div className="education-body">
            <span className="education-degree">Tecnólogo em Análise e Desenvolvimento de Sistemas</span>
            <span className="education-institution">Faculdades Integradas Einstein de Limeira</span>
            <span className="education-year">2018 – 2021</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
