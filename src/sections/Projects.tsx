import { useCallback, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '../data/projects';
import ProjectDialog from '../components/ProjectDialog';
import type { Project } from '../components/ProjectDialog';

const STACK_PREVIEW = 3;

type CardProps = {
  project: Project;
  index: number;
  onOpen: () => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
};

const ProjectCard = ({ project, index, onOpen, buttonRef }: CardProps) => {
  // Cursor-following highlight: write the pointer position into CSS variables
  // instead of React state, so moving the mouse never re-renders the card.
  const onPointerMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={onOpen}
        onMouseMove={onPointerMove}
        aria-haspopup="dialog"
        className="group relative w-full h-full text-left flex flex-col rounded-3xl p-2 bg-white dark:bg-dark-800/70 border border-dark-200 dark:border-dark-700/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary-400/60 dark:hover:border-primary-500/40 hover:shadow-[0_20px_50px_-20px_rgb(var(--tw-primary-500)/0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-dark-900"
      >
        {/* Spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgb(var(--tw-primary-500) / 0.10), transparent 45%)',
          }}
        />

        <span className="relative block overflow-hidden rounded-2xl bg-dark-900 aspect-[3/2]">
          <img
            src={project.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </span>

        <span className="relative flex flex-col flex-1 px-3 pt-4 pb-3">
          <span className="flex items-start justify-between gap-3">
            <span className="min-w-0">
              <span className="block text-lg font-semibold tracking-tight text-dark-900 dark:text-white">
                {project.title}
              </span>
              <span className="mt-1 block text-sm text-dark-600 dark:text-dark-400 leading-snug">
                {project.tagline}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 grid place-items-center w-9 h-9 rounded-full border border-dark-200 dark:border-dark-600 text-dark-600 dark:text-dark-300 transition-all duration-300 group-hover:bg-primary-600 group-hover:border-primary-600 group-hover:text-on-primary group-hover:rotate-45"
            >
              <FiArrowUpRight size={16} />
            </span>
          </span>

          <span className="mt-auto pt-5 flex items-center justify-between gap-3 text-xs text-dark-500 dark:text-dark-400">
            <span className="truncate">
              {project.technologies.slice(0, STACK_PREVIEW).join(' · ')}
              {project.technologies.length > STACK_PREVIEW && ` · +${project.technologies.length - STACK_PREVIEW}`}
            </span>
            <span className="shrink-0 tabular-nums">{project.date}</span>
          </span>
        </span>
      </button>
    </motion.li>
  );
};

const Projects = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = useCallback(() => {
    const returnTo = openIndex;
    setOpenIndex(null);
    // Return focus to the card for the project that was showing (it may differ
    // from the one clicked if the user paged through with prev/next).
    if (returnTo !== null) requestAnimationFrame(() => cardRefs.current[returnTo]?.focus({ preventScroll: true }));
  }, [openIndex]);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + projects.length) % projects.length)),
    [],
  );
  const next = useCallback(() => setOpenIndex((i) => (i === null ? i : (i + 1) % projects.length)), []);

  return (
    <section id="projects" className="section-container">
      <div className="text-center mb-12 md:mb-16">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>
        <motion.p
          className="text-dark-600 dark:text-dark-400 text-base sm:text-lg max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Products I've designed, built and shipped. Open one for the details.
        </motion.p>
      </div>

      <ul className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpen={() => setOpenIndex(index)}
            buttonRef={(el) => {
              cardRefs.current[index] = el;
            }}
          />
        ))}
      </ul>

      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <a
          href="https://github.com/bhavy67"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex items-center gap-2"
        >
          <FiGithub />
          More on GitHub
        </a>
      </motion.div>

      <ProjectDialog
        project={openIndex === null ? null : projects[openIndex]}
        position={(openIndex ?? 0) + 1}
        total={projects.length}
        onClose={close}
        onPrev={prev}
        onNext={next}
      />
    </section>
  );
};

export default Projects;
