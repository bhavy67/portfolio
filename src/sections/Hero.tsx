import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiHashnode } from 'react-icons/si';
import { personalInfo } from '../data/personal';
import profilePhoto from '../assets/profile-photo.webp';

const socialLinks = [
  { icon: FiLinkedin, url: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: FiGithub, url: personalInfo.social.github, label: 'GitHub' },
  { icon: SiHashnode, url: personalInfo.social.hashnode, label: 'Hashnode' },
  { icon: FiMail, url: `mailto:${personalInfo.email}`, label: 'Email' },
];

const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

const Hero = () => {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };
  const item = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  };

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-16">
      {/* Quiet background: one soft wash of the theme colour */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-dark-950 dark:via-dark-900 dark:to-dark-950" />
        <div className="hidden sm:block mono:hidden absolute -top-32 -left-24 w-[36rem] h-[36rem] rounded-full bg-primary-400/10 dark:bg-primary-600/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          className="grid lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-16 items-center"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <div className="text-center lg:text-left">
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-green-200 bg-green-50 text-green-800 dark:border-green-500/25 dark:bg-green-500/10 dark:text-green-300"
            >
              <span className="relative flex w-2 h-2" aria-hidden="true">
                <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-green-500" />
              </span>
              {personalInfo.availability.label}
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-5 sm:mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-dark-900 dark:text-white"
            >
              Hi, I'm <span className="gradient-text whitespace-nowrap">{personalInfo.name}</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 text-lg sm:text-2xl leading-snug text-dark-600 dark:text-dark-300 max-w-2xl mx-auto lg:mx-0"
            >
              Software engineer with{' '}
              <span className="font-semibold text-dark-900 dark:text-white">
                {personalInfo.yearsOfExperience} years
              </span>{' '}
              of experience building complex, data-heavy web products.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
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
                    className="grid place-items-center w-10 h-10 rounded-xl text-dark-600 dark:text-dark-300 bg-dark-100/80 dark:bg-dark-800 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.figure variants={item} className="order-first lg:order-last mx-auto">
            <img
              src={profilePhoto}
              alt={`Portrait of ${personalInfo.name}`}
              width={720}
              height={720}
              fetchPriority="high"
              className="w-40 h-40 sm:w-60 sm:h-60 lg:w-80 lg:h-80 object-cover rounded-[2rem] lg:rounded-[2.5rem] bg-dark-100 dark:bg-dark-800 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_30px_60px_-30px_rgb(var(--tw-primary-500)/0.5)]"
            />
            <figcaption className="mt-4 text-center text-xs sm:text-sm text-dark-500 dark:text-dark-400">
              {personalInfo.location}
            </figcaption>
          </motion.figure>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
