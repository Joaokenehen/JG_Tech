import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Instagram,
  Mail,
  MessageCircle,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import servico1 from '../assets/servico1.png';
import servico2 from '../assets/servico2.png';
import { servicos } from '../data/servicesData';
import { trabalhosRealizados } from '../data/completedServicesData';
import '../styles/services.css';

const whatsappUrl = 'https://wa.me/5544997025387';
const banners = [
  {
    image: servico1,
    alt: 'Montagem e formatação de computador desktop',
  },
  {
    image: servico2,
    alt: 'Manutenção de computador em bancada técnica',
  },
];

function getInitialTheme(): 'light' | 'dark' {
  try {
    const savedTheme = window.localStorage.getItem('jg-tech-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function Servicos() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [activeBanner, setActiveBanner] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const currentBanner = banners[activeBanner];

  useEffect(() => {
    try {
      window.localStorage.setItem('jg-tech-theme', theme);
    } catch {
      // The selected theme still works for this visit when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    if (!isAutoplay) return;
    const timer = window.setInterval(() => {
      setActiveBanner((current) => (current + 1) % banners.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isAutoplay]);

  const changeBanner = (direction: number) => {
    setActiveBanner((current) => (current + direction + banners.length) % banners.length);
  };

  return (
    <div className={`services-page ${theme === 'dark' ? 'theme-dark' : ''}`}>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="JG Tech, início">
          <img src="/JGLogo.svg" alt="" />
          <span>JG<span className="brand-accent">.</span>TECH</span>
        </a>
        <nav className={`main-nav ${isMobileNavOpen ? 'mobile-open' : ''}`} aria-label="Navegação principal">
          <a href="#servicos" onClick={() => setIsMobileNavOpen(false)}>Serviços</a>
          <a href="#trabalhos" onClick={() => setIsMobileNavOpen(false)}>Trabalhos</a>
          <a href="#sobre" onClick={() => setIsMobileNavOpen(false)}>Sobre</a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
            aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
            title={theme === 'light' ? 'Tema escuro' : 'Tema claro'}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a className="header-cta" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Vamos conversar pelo WhatsApp">
            <span className="header-cta-full">Vamos conversar</span>
            <span className="header-cta-compact">Conversar</span>
            <ArrowUpRight size={16} />
          </a>
          <button className="mobile-menu" type="button" aria-label={isMobileNavOpen ? 'Fechar navegação' : 'Abrir navegação'} aria-expanded={isMobileNavOpen} onClick={() => setIsMobileNavOpen((open) => !open)}>
            {isMobileNavOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-banner" id="inicio" aria-label="Serviços em destaque">
          <img className="banner-image" key={currentBanner.image} src={currentBanner.image} alt={currentBanner.alt} />
          <button className="banner-arrow banner-arrow-left" type="button" aria-label="Banner anterior" onClick={() => changeBanner(-1)}><ArrowLeft size={19} /></button>
          <button className="banner-arrow banner-arrow-right" type="button" aria-label="Próximo banner" onClick={() => changeBanner(1)}><ArrowRight size={19} /></button>
          <div className="banner-pagination" aria-label="Escolher banner">
            {banners.map((banner, index) => (
              <button
                type="button"
                key={banner.image}
                className={index === activeBanner ? 'active' : ''}
                aria-label={`Mostrar banner ${index + 1}`}
                aria-current={index === activeBanner}
                onClick={() => setActiveBanner(index)}
              />
            ))}
          </div>
        </section>

        <section className="services-section section-shell" id="servicos">
          <div className="section-heading">
            <div>
              <p className="eyebrow">O QUE POSSO FAZER POR VOCÊ</p>
              <h2>Serviços pensados<br />para o seu dia a dia.</h2>
            </div>
            <p className="section-intro">Do computador que precisa de cuidado ao projeto digital que está na sua cabeça.</p>
          </div>
          <div className="service-grid">
            {servicos.map((service, index) => (
              <article className="service-tile" key={service.name}>
                <div className="tile-topline"><span>0{index + 1}</span><span className="tile-icon">{service.icon}</span></div>
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
                <div className="service-details">{service.detalhes}</div>
                <a className="tile-link" href={`${whatsappUrl}?text=${encodeURIComponent(`Olá! Tenho interesse em ${service.name}.`)}`} target="_blank" rel="noreferrer" aria-label={`Pedir orçamento para ${service.name}`}>
                  <ArrowUpRight size={18} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section section-shell" id="trabalhos">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FEITO COM CAPRICHO</p>
              <h2>Trabalhos realizados<span className="brand-accent">.</span></h2>
            </div>
            <p className="section-intro">Um pouco do que já saiu da bancada e ganhou vida por aqui.</p>
          </div>
          {trabalhosRealizados.length > 0 ? (
            <div className="work-grid">
              {trabalhosRealizados.map((work) => (
                <article className="work-card" key={work.id}>
                  {work.image ? (
                    <img className="work-image" src={work.image} alt={work.imageAlt ?? work.title} loading="lazy" />
                  ) : (
                    <div className="work-placeholder"><Code2 size={30} /><span>JG / TRABALHO</span></div>
                  )}
                  <div className="work-copy">
                    <p className="eyebrow">{work.category}{work.date ? ` · ${work.date}` : ''}</p>
                    <h3>{work.title}</h3>
                    <p>{work.description}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="work-empty">
              <span className="empty-number">01—</span>
              <div>
                <h3>Este espaço é para os próximos trabalhos.</h3>
                <p>Adicione cada serviço concluído em <code>completedServicesData.ts</code> e ele aparece aqui automaticamente.</p>
              </div>
              <Code2 size={25} aria-hidden="true" />
            </div>
          )}
        </section>

        <section className="about-strip section-shell" id="sobre">
          <div className="about-monogram">JG<span>.</span></div>
          <div className="about-copy">
            <p className="eyebrow">PRAZER, JOÃO GUSTAVO</p>
            <h2>Tecnologia boa é aquela que faz sentido para você.</h2>
            <p>Atendimento direto e soluções feitas com cuidado — seja para colocar seu equipamento em dia ou tirar uma ideia digital do papel.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <nav className="footer-contact-links" aria-label="Contato">
          <a className="footer-contact-link" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp">
            <MessageCircle size={19} aria-hidden="true" /><span>WhatsApp</span>
          </a>
          <a className="footer-contact-link" href="https://www.instagram.com/jgkenehen_tech/" target="_blank" rel="noreferrer" aria-label="Abrir Instagram da JG Tech">
            <Instagram size={19} aria-hidden="true" /><span>Instagram</span>
          </a>
          <a className="footer-contact-link" href="mailto:joaokenehen.dev@outlook.com" aria-label="Enviar e-mail para JG Tech">
            <Mail size={19} aria-hidden="true" /><span>E-mail</span>
          </a>
        </nav>
        <p>João Gustavo Quennehen · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
