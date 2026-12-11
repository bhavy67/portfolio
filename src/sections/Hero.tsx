import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiHashnode } from 'react-icons/si';
import { personalInfo } from '../data/personal';
import profilePhoto from '../assets/profile-photo.webp';
import { DURATION, EASE } from '../lib/motion';
import { isIntroRevealed, onIntroRevealed } from '../lib/intro';

const socialLinks = [
  { icon: FiLinkedin, url: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: FiGithub, url: personalInfo.social.github, label: 'GitHub' },
  { icon: SiHashnode, url: personalInfo.social.hashnode, label: 'Hashnode' },
  { icon: FiMail, url: `mailto:${personalInfo.email}`, label: 'Email' },
];

const Word = ({ children, variants, className = '' }: { children: string; variants: Variants; className?: string }) => (
  // pb/-mb keeps descenders (y, g) inside the mask without changing line height
  <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
    <motion.span variants={variants} className={`inline-block ${className}`}>
      {children}
    </motion.span>
  </span>
);

const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked exit: as the hero leaves, the content drifts up, dims and the
  // portrait recedes slightly, like a scene handing off to the next one.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const exit = reduceMotion ? undefined : { opacity: contentOpacity, y: contentY };

  // Hold the entrance until the intro overlay starts lifting, so it's seen.
  const [ready, setReady] = useState(isIntroRevealed);
  useEffect(() => (ready ? undefined : onIntroRevealed(() => setReady(true))), [ready]);

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  };
  const item = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: DURATION.reveal, ease: EASE } },
  };
  // Headline: each word rises from behind its own baseline, keynote-style.
  const headline = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };
  const word: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { y: '105%' },
    visible: { opacity: 1, y: 0, transition: { duration: DURATION.hero, ease: EASE } },
  };

  return (
    <section ref={sectionRef} id="home" className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-16">
      <motion.div style={exit} className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <motion.div
          className="grid lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-16 items-center"
          variants={container}
          initial="hidden"
          animate={ready ? 'visible' : 'hidden'}
        >
          <div className="text-center lg:text-left">
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-dark-900/[0.05] text-dark-700 dark:bg-white/[0.08] dark:text-dark-200"
            >
              <span className="relative flex w-2 h-2" aria-hidden="true">
                <span className="absolute inline-flex w-full h-full rounded-full bg-green-500 opacity-50 motion-safe:animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-green-500" />
              </span>
              {personalInfo.availability.label}
            </motion.p>

            <motion.h1
              variants={headline}
              className="mt-5 sm:mt-6 text-[2.75rem] sm:text-7xl lg:text-[5.5rem] font-semibold leading-[1.02] text-dark-900 dark:text-white"
            >
              <Word variants={word}>Hi,</Word> <Word variants={word}>I'm</Word>{' '}
              <Word variants={word} className="gradient-text whitespace-nowrap">{personalInfo.name}</Word>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-lg sm:text-2xl leading-snug text-dark-500 dark:text-dark-400 max-w-2xl mx-auto lg:mx-0"
            >
              Software engineer with{' '}
              <span className="font-medium text-dark-900 dark:text-white">
                {personalInfo.yearsOfExperience} years
              </span>{' '}
              of experience building complex, data-heavy web products.
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#projects');
                }}
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                View projects <FiArrowRight aria-hidden="true" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                className="btn-secondary inline-flex items-center justify-center"
              >
                Get in touch
              </a>
            </motion.div>

            <motion.ul variants={item} className="mt-8 flex gap-2 justify-center lg:justify-start">
              {socialLinks.map(({ icon: Icon, url, label }) => (
                <li key={label}>
                  <a
                    href={url}
                    target={url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid place-items-center w-10 h-10 rounded-full text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white hover:bg-dark-900/[0.05] dark:hover:bg-white/[0.08] transition-[color,background-color,transform] duration-300 active:scale-[0.92]"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.figure variants={item} style={reduceMotion ? undefined : { scale: photoScale }} className="order-first lg:order-last mx-auto">
            <img
              src={profilePhoto}
              alt={`Portrait of ${personalInfo.name}`}
              width={720}
              height={720}
              fetchPriority="high"
              className="w-40 h-40 sm:w-60 sm:h-60 lg:w-80 lg:h-80 object-cover rounded-[2rem] lg:rounded-[2.5rem] bg-dark-100 dark:bg-dark-800 ring-1 ring-black/[0.06] dark:ring-white/[0.08] shadow-[0_24px_48px_-28px_rgb(0_0_0/0.3)]"
            />
            <figcaption className="mt-4 text-center text-xs sm:text-sm text-dark-500 dark:text-dark-400">
              {personalInfo.location}
            </figcaption>
          </motion.figure>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
