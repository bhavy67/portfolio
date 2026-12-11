import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiArrowDown } from 'react-icons/fi';
import { personalInfo } from '../data/personal';
import { useScrollPosition } from '../hooks/useCustomHooks';
import ThemeSwitcher from './ThemeSwitcher';
import { DURATION, EASE, STAGGER } from '../lib/motion';

const SCRAMBLE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const full = 'bhavy';
// Humanized — b is slow (thinking), h-a-v quick burst, y slightly hesitant
const charDelays = [220, 340, 415, 478, 560];

const Logo = ({ onNavigate }: { onNavigate: () => void }) => {
  const [typed, setTyped] = useState('');
  const [showCursor, setShowCursor] = useState(false);
  const [hideCursor, setHideCursor] = useState(false);
  const [showDot, setShowDot] = useState(false);
  const [display, setDisplay] = useState('');
  const scrambleInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const isTypingDone = useRef(false);

  // Boot sequence: type → cursor blinks → cursor fades → status dot appears
  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    charDelays.forEach((delay, i) => {
      const t = setTimeout(() => {
        setTyped(full.slice(0, i + 1));
        setDisplay(full.slice(0, i + 1));
        if (i === full.length - 1) {
          isTypingDone.current = true;
          setShowCursor(true);
          const t2 = setTimeout(() => {
            setHideCursor(true);
            const t3 = setTimeout(() => setShowDot(true), 200);
            timeouts.push(t3);
          }, 2000);
          timeouts.push(t2);
        }
      }, delay);
      timeouts.push(t);
    });

    return () => timeouts.forEach(clearTimeout);
  }, []);

  // Scramble: letters cycle through random chars, resolve left-to-right
  const startScramble = () => {
    if (!isTypingDone.current) return;

    let iteration = 0;
    scrambleInterval.current = setInterval(() => {
      const result = full
        .split('')
        .map((char, i) => {
          if (i < Math.floor(iteration)) return char;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');

      setDisplay(result);
      iteration += 0.38;

      if (iteration > full.length) {
        clearInterval(scrambleInterval.current!);
        setDisplay(full);
      }
    }, 32);
  };

  const stopScramble = () => {
    if (scrambleInterval.current) clearInterval(scrambleInterval.current);
    setDisplay(full);
  };

  return (
    <div className="flex items-center gap-2.5">
      <motion.a
        href="#home"
        onClick={(e) => { e.preventDefault(); onNavigate(); }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={startScramble}
        onHoverEnd={stopScramble}
        className="flex items-baseline select-none cursor-pointer"
      >
        {/* The slash — slides in first, anchors the mark */}
        <motion.span
          data-intro-target
          className="font-mono text-xl font-bold gradient-text leading-none pr-[1px]"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          /
        </motion.span>

        {/* Name — shows scrambled chars on hover, typed text otherwise */}
        <span className="font-mono text-xl font-semibold text-dark-900 dark:text-white tracking-tight leading-none">
          {display}
        </span>

        {/* Cursor while typing in progress */}
        {!showCursor && typed.length > 0 && (
          <motion.span
            className="inline-block w-[2px] h-[18px] bg-primary-400 ml-[2px] translate-y-[1px]"
            animate={{ opacity: [1, 0.15] }}
            transition={{ duration: 0.4, repeat: Infinity, repeatType: 'reverse' }}
          />
        )}

        {/* Cursor after typing — blinks then disappears */}
        {showCursor && !hideCursor && (
          <motion.span
            className="inline-block w-[2px] h-[18px] bg-primary-500 ml-[2px] translate-y-[1px]"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.55, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          />
        )}
      </motion.a>

      {/* Status dot — appears after boot sequence, stays ambient */}
      <AnimatePresence>
        {showDot && (
          <motion.div
            className="group relative flex items-center cursor-default"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5, duration: 0.4 }}
          >
            {/* Outer pulse ring */}
            <motion.span
              className="absolute w-3 h-3 rounded-full bg-emerald-400/30"
              animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
            />
            {/* Inner solid dot */}
            <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400 block" />

            {/* Tooltip */}
            <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="px-2.5 py-1.5 bg-dark-950 dark:bg-dark-700 text-white text-[11px] font-medium rounded-lg whitespace-nowrap shadow-xl">
                Open to good problems
                <div className="absolute -top-[4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-dark-950 dark:bg-dark-700 rotate-45" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Which nav item owns each section. Skills sits under "About" with Education;
// the hero and GitHub activity have no nav item.
const SECTION_TO_NAV: Record<string, string> = {
  experience: '#experience',
  education: '#education',
  skills: '#education',
  projects: '#projects',
  blogs: '#blogs',
  contact: '#contact',
};

// The section whose top has passed 40% of the viewport, or Contact at the very bottom.
// Measured at most once per frame while scrolling.
const useActiveSection = () => {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const section of document.querySelectorAll<HTMLElement>('main section[id]')) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
      }
      setActive(atBottom ? '#contact' : current ? (SECTION_TO_NAV[current] ?? null) : null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return active;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 50;
  const active = useActiveSection();

  const navLinks = [
    // Same order as the sections on the page
    { name: 'Work', href: '#experience' },
    { name: 'About', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Writing', href: '#blogs' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass py-3'
            : 'bg-transparent py-4 nav:py-6'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: DURATION.reveal, ease: EASE }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Logo onNavigate={() => scrollToSection('#home')} />

            {/* Desktop Navigation */}
            <div className="hidden nav:flex items-center gap-1">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  aria-current={active === link.href ? 'location' : undefined}
                  className={`relative isolate px-3.5 py-1.5 rounded-full text-sm transition-colors duration-300 active:scale-[0.97] ${
                    active === link.href
                      ? 'text-dark-900 dark:text-white'
                      : 'text-dark-600 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white'
                  }`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: DURATION.reveal, ease: EASE, delay: index * STAGGER }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                >
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-dark-900/[0.06] dark:bg-white/[0.1]"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  {link.name}
                </motion.a>
              ))}

              <motion.a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium bg-dark-900/[0.05] text-dark-900 dark:bg-white/[0.1] dark:text-white hover:bg-dark-900/[0.09] dark:hover:bg-white/[0.16] transition-colors duration-300"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION.reveal, ease: EASE, delay: navLinks.length * STAGGER }}
              >
                Résumé <FiArrowDown aria-hidden="true" />
              </motion.a>

              {/* Theme Switcher */}
              <ThemeSwitcher />
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3 nav:hidden">
              <ThemeSwitcher />

              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full bg-dark-900/[0.05] dark:bg-white/[0.08] text-dark-700 dark:text-dark-200 transition-colors"
                whileTap={{ scale: 0.9 }}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
              >
                {isOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className={`fixed inset-0 z-30 nav:hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />

        {/* Menu Content */}
        <motion.div
          className="absolute top-20 right-4 left-4 max-w-md mx-auto max-h-[calc(100vh-7rem)] overflow-y-auto glass !border rounded-3xl p-6 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.35)]"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            y: isOpen ? 0 : -20,
            scale: isOpen ? 1 : 0.95,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                aria-current={active === link.href ? 'location' : undefined}
                className={`text-base font-medium py-3 px-4 rounded-2xl transition-colors active:scale-[0.98] ${
                  active === link.href
                    ? 'text-dark-900 dark:text-white bg-dark-900/[0.06] dark:bg-white/[0.1]'
                    : 'text-dark-700 dark:text-dark-300 hover:bg-dark-900/[0.04] dark:hover:bg-white/[0.06]'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: isOpen ? 1 : 0,
                  x: isOpen ? 0 : -20,
                }}
                transition={{ delay: index * 0.05 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
              >
                {link.name}
              </motion.a>
            ))}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full font-medium bg-primary-600 text-on-primary hover:bg-primary-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Résumé <FiArrowDown aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Navbar;
