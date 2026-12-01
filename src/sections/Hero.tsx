import { Mail, Briefcase, ChevronDown, Zap } from 'lucide-react';
import Button from '../components/Button';
import Aurora from '../components/ui/Aurora';
import CountUp from '../components/ui/CountUp';
import RotatingText from '../components/ui/RotatingText';
import ShinyText from '../components/ui/ShinyText';

interface HeroProps {
  isVisible: boolean;
  onNavigate: (section: string) => void;
}

const Hero = ({ isVisible, onNavigate }: HeroProps) => {
  return (
    <section id="home" className={`hero ${isVisible ? 'visible' : ''}`}>
      <div className="hero-background">
        <Aurora
          colorStops={['#6366f1', '#8b5cf6', '#ec4899']}
          speed={0.5}
          amplitude={1.2}
        />
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <Zap size={16} />
          <ShinyText text="Disponível para novos projetos" speed={3} />
        </div>

        <h1 className="hero-title">
          Olá, eu sou <span className="gradient-text">Iago Freire</span>
        </h1>

        <p className="hero-subtitle">
          <RotatingText
            texts={['Software Engineer Fullstack', 'React · Next.js · Node.js', 'TypeScript & LLMs']}
            mainClassName="rotating-text-main"
            splitBy="words"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            rotationInterval={3000}
          />
        </p>

        <p className="hero-description">
          Desenvolvedor Fullstack com 7 anos de experiência em produtos digitais, com foco em
          React, Next.js, Node.js e TypeScript — de apps mobile e integração de LLMs ao backend em tempo real.
        </p>

        <div className="hero-buttons">
          <Button
            variant="primary"
            onClick={() => onNavigate('contact')}
            icon={<Mail size={20} />}
          >
            Entre em Contato
          </Button>
          <Button
            variant="secondary"
            onClick={() => onNavigate('experience')}
            icon={<Briefcase size={20} />}
          >
            Ver Experiência
          </Button>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-number">
              <CountUp from={0} to={7} suffix="+" duration={2} />
            </div>
            <div className="stat-label">Anos de Experiência</div>
          </div>
          <div className="stat">
            <div className="stat-number">
              <CountUp from={0} to={10} suffix="+" duration={2} />
            </div>
            <div className="stat-label">Tecnologias</div>
          </div>
          <div className="stat">
            <div className="stat-number">
              <CountUp from={0} to={4} duration={1.5} />
            </div>
            <div className="stat-label">Empresas</div>
          </div>
        </div>
      </div>

      <button className="scroll-indicator" onClick={() => onNavigate('about')}>
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;
