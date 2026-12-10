import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowDown, FiArrowRight, FiGithub, FiImage, FiLinkedin, FiMail, FiTerminal } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import heroImg from '../../assets/hero-portrait.jpeg';
import DotGrid from '../ui/DotGrid';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { label: 'GitHub', icon: FiGithub, href: personalInfo.github },
  { label: 'LinkedIn', icon: FiLinkedin, href: personalInfo.linkedin },
  { label: 'Email', icon: FiMail, href: `mailto:${personalInfo.email}` },
];

function CountUp({ target, suffix = '', reducedMotion }) {
  const valueRef = useRef(null);

  useEffect(() => {
    const element = valueRef.current;
    if (!element || reducedMotion) return;

    const progress = { value: 0 };
    const animation = gsap.to(progress, {
      value: target,
      duration: 1.5,
      ease: 'power2.out',
      onUpdate: () => {
        element.textContent = Math.round(progress.value) + suffix;
      },
      scrollTrigger: { trigger: element, start: 'top 95%', once: true },
    });

    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, [target, suffix, reducedMotion]);

  return <span ref={valueRef}>{(reducedMotion ? target : 0) + suffix}</span>;
}

function RoleSwitcher({ roles, reducedMotion }) {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentRole(index => (index + 1) % roles.length), 2800);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <p className="hero-terminal-role">
      <span aria-hidden="true" className="hero-terminal-chevron">›</span>
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={currentRole}
          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
        >
          {roles[currentRole]}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}

export default function Hero() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  return (
    <section id="home" className="hero-terminal-section" aria-labelledby="hero-title">
      <div className="hero-terminal-dots" aria-hidden="true">
        <DotGrid
          dotSize={2.5}
          gap={24}
          baseColor={theme === 'light' ? '#cbd1e4' : '#252528'}
          activeColor={theme === 'light' ? '#6e62a4' : '#ffffff'}
          proximity={120}
          shockRadius={220}
          shockStrength={5}
          resistance={750}
          returnDuration={1.2}
        />
      </div>

      <div className="section-container hero-terminal-shell">
        <motion.div
          className="hero-terminal"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <header className="hero-terminal-bar">
            <div className="hero-terminal-session">
              <span className="hero-terminal-icon"><FiTerminal aria-hidden="true" /></span>
              <span>~/portfolio</span>
            </div>
            <p className="hero-terminal-status">
              <span className="hero-terminal-status-dot" aria-hidden="true" />
              Available for work
            </p>
          </header>

          <div className="hero-terminal-body">
            <div>
              <p className="hero-terminal-prompt" aria-hidden="true"><span>$</span> whoami</p>
              <p className="hero-terminal-greeting">Hello, I'm</p>
              <h1 id="hero-title">{personalInfo.name}</h1>
              <RoleSwitcher roles={personalInfo.roles} reducedMotion={reducedMotion} />
              <p className="hero-terminal-bio">{personalInfo.bio}</p>

              <div className="hero-terminal-actions">
                <button type="button" className="hero-terminal-action hero-terminal-action--primary" onClick={() => scrollTo('projects')}>
                  View Projects <FiArrowRight aria-hidden="true" />
                </button>
                <button type="button" className="hero-terminal-action" onClick={() => scrollTo('contact')}>
                  Hire Me
                </button>
              </div>
            </div>

            <figure className="hero-terminal-profile">
              <div className="hero-terminal-portrait">
                <span className="hero-terminal-image-file" aria-hidden="true">
                  <FiImage /> hero-portrait.jpeg
                </span>
                <div className="hero-terminal-photo-frame">
                  <div className="hero-terminal-photo">
                    <img src={heroImg} alt={personalInfo.name} width="1254" height="1254" />
                  </div>
                </div>
              </div>
              <figcaption>
                <strong>{personalInfo.name}</strong>
                <span>Full Stack Dev</span>
              </figcaption>
            </figure>
          </div>

          <footer className="hero-terminal-footer">
            <dl className="hero-terminal-stats">
              {personalInfo.stats.map(stat => (
                <div key={stat.label} className="hero-terminal-stat">
                  <dt>{stat.label}</dt>
                  <dd><CountUp target={stat.value} suffix={stat.suffix} reducedMotion={reducedMotion} /></dd>
                </div>
              ))}
            </dl>

            <nav className="hero-terminal-socials" aria-label="Social links">
              {socials.map(({ label, icon: Icon, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </nav>
          </footer>
        </motion.div>

        <button type="button" className="hero-terminal-scroll" onClick={() => scrollTo('about')}>
          Scroll <FiArrowDown aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
