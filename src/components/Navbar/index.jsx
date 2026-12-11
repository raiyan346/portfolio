import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { FiHome, FiUser, FiBriefcase, FiMail, FiFileText, FiBookOpen, FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../../hooks/useTheme';
import './Navbar.css';

const navLinks = [
  { href: '#home', label: 'Home', icon: FiHome },
  { href: '#about', label: 'About', icon: FiUser },
  { href: '#projects', label: 'Projects', icon: FiBriefcase },
  { href: '#contact', label: 'Contact', icon: FiMail },
  { href: '#blog', label: 'Blog', icon: FiBookOpen },
  { href: '/Raiyan_Resume_New.pdf', label: 'Resume', icon: FiFileText, isExternal: true },
];

function DockItem({ href, label, Icon, mouseX, isExternal, activeSection, scrollTo }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  // Measure distance to mouse clientX for proximity magnification
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Smooth spring size based on mouse proximity (40px to 64px)
  const sizeSpring = useSpring(
    useTransform(distance, [-120, 0, 120], [42, 64, 42]),
    { damping: 15, mass: 0.1, stiffness: 200 }
  );
  const itemSize = useTransform(sizeSpring, size => `${size}px`);

  const isActive = activeSection === href.replace('#', '') && !isExternal;

  const handleClick = (e) => {
    if (isExternal) return;
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <div
      ref={ref}
      style={{ position: 'relative' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip Label */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="dock-tooltip"
            aria-hidden="true"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 56, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{ x: '-50%' }}
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        className="dock-control"
        href={href}
        aria-label={label}
        aria-current={isActive ? 'location' : undefined}
        onClick={handleClick}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        style={{ '--dock-item-size': itemSize }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon size="1.05em" aria-hidden="true" />
      </motion.a>
    </div>
  );
}

export default function Navbar({ isBlog }) {
  const [active, setActive] = useState('home');
  const mouseX = useMotionValue(Infinity);
  const { theme, toggleTheme } = useTheme();
  const ThemeIcon = theme === 'light' ? FiMoon : FiSun;
  const themeLabel = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';

  /* ---- active section detection ---- */
  useEffect(() => {
    if (isBlog) return;
    const ids = navLinks.filter(l => !l.isExternal).map(l => l.href.replace('#', ''));
    const observers = [];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.25, rootMargin: '-100px 0px -100px 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, [isBlog]);

  const scrollTo = (href) => {
    if (href === '#blog') {
      window.location.hash = '#blog';
      return;
    }
    if (window.location.hash === '#blog') {
      window.location.hash = href;
      setTimeout(() => {
        const id = href.replace('#', '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return;
    }
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll progress bar at the top */}
      <div
        id="scroll-bar"
        className="scroll-progress-bar"
        style={{ width: '0%' }}
      />

      {/* Floating Apple-Style Dock Nav */}
      <div className="site-nav">
        <motion.nav
          className="site-dock glass"
          aria-label="Main navigation"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          onMouseMove={e => mouseX.set(e.clientX)}
          onMouseLeave={() => mouseX.set(Infinity)}
        >
          {navLinks.map(item => (
            <DockItem
              key={item.href}
              href={item.href}
              label={item.label}
              Icon={item.icon}
              mouseX={mouseX}
              isExternal={item.isExternal}
              activeSection={isBlog ? 'blog' : active}
              scrollTo={scrollTo}
            />
          ))}
          <motion.button
            type="button"
            className="dock-control dock-theme-toggle"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={toggleTheme}
            whileTap={{ scale: 0.95 }}
          >
            <ThemeIcon size="1.05em" aria-hidden="true" />
          </motion.button>
        </motion.nav>
      </div>
    </>
  );
}
