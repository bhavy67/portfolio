import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '../data/projects';
import ProjectDialog from '../components/ProjectDialog';
import type { Project } from '../components/ProjectDialog';

const STACK_PREVIEW = 3;
const HASH_PREFIX = '#project-';

const indexFromHash = (hash: string) => {
  if (!hash.startsWith(HASH_PREFIX)) return null;
  const i = projects.findIndex((p) => p.slug === hash.slice(HASH_PREFIX.length));
  return i === -1 ? null : i;
};

type CardProps = {
  project: Project;
  index: number;
  onOpen: () => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
};

const ProjectCard = ({ project, index, onOpen, buttonRef }: CardProps) => {
  const taglineId = useId();

  // Cursor-following highlight: the pointer position goes into CSS variables
  // rather than React state, so moving the mouse never re-renders the card.
  const onPointerMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.li
      className="flex"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/*
        Card = article with a real heading. The title's <button> is "stretched"
        over the whole card (after:inset-0), so the full card is clickable while
        the accessible name stays just the title, and headings remain navigable.
      */}
      <article
        onMouseMove={onPointerMove}
        className="group relative flex flex-col w-full rounded-3xl p-2 bg-white dark:bg-dark-800 border border-black/[0.06] dark:border-white/[0.08] transition-[box-shadow,border-color] duration-500 ease-out can-hover:hover:border-black/[0.1] dark:can-hover:hover:border-white/[0.14] can-hover:hover:shadow-[0_24px_60px_-28px_rgb(0_0_0/0.28)] dark:can-hover:hover:shadow-[0_24px_60px_-28px_rgb(0_0_0/0.9)] active:scale-[0.995] motion-reduce:transform-none motion-reduce:transition-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-500 has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-white dark:has-[:focus-visible]:ring-offset-black"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 can-hover:group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgb(var(--tw-primary-500) / 0.10), transparent 45%)',
          }}
        />

        <div className="relative overflow-hidden rounded-2xl bg-dark-100 dark:bg-dark-900 aspect-[3/2]">
          <img
            src={project.image}
            alt=""
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out can-hover:group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none"
          />
        </div>

        <div className="flex flex-col flex-1 px-3 pt-4 pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold tracking-tight text-dark-900 dark:text-white">
                <button
                  ref={buttonRef}
                  type="button"
                  onClick={onOpen}
                  aria-haspopup="dialog"
                  aria-describedby={taglineId}
                  className="text-left truncate max-w-full focus:outline-none after:absolute after:inset-0 after:z-10 after:rounded-3xl after:content-['']"
                >
                  {project.title}
                </button>
              </h3>
              <p id={taglineId} className="mt-1 text-sm leading-snug text-dark-600 dark:text-dark-400 line-clamp-2">
                {project.tagline}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="shrink-0 grid place-items-center w-9 h-9 rounded-full border border-dark-200 dark:border-dark-600 text-dark-600 dark:text-dark-300 transition-[transform,background-color,border-color,color] duration-300 can-hover:group-hover:bg-primary-600 can-hover:group-hover:border-primary-600 can-hover:group-hover:text-on-primary can-hover:group-hover:rotate-45 motion-reduce:transform-none"
            >
              <FiArrowUpRight size={16} />
            </span>
          </div>

          <div className="mt-auto pt-5 flex items-center justify-between gap-3 text-xs text-dark-500 dark:text-dark-400">
            <span className="truncate">
              <span className="sr-only">Built with </span>
              {project.technologies.slice(0, STACK_PREVIEW).join(' · ')}
              {project.technologies.length > STACK_PREVIEW && (
                <span aria-label={`and ${project.technologies.length - STACK_PREVIEW} more`}>
                  {` · +${project.technologies.length - STACK_PREVIEW}`}
                </span>
              )}
            </span>
            <span className="shrink-0 tabular-nums">{project.date}</span>
          </div>
        </div>
      </article>
    </motion.li>
  );
};

const Projects = () => {
  // Deep link: /#project-kairo opens that project straight away.
  const [openIndex, setOpenIndex] = useState<number | null>(() =>
    typeof window === 'undefined' ? null : indexFromHash(window.location.hash),
  );
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pushedHistory = useRef(false);

  const writeHash = (index: number, mode: 'push' | 'replace') => {
    const url = `${window.location.pathname}${window.location.search}${HASH_PREFIX}${projects[index].slug}`;
    if (mode === 'push') window.history.pushState({ projectDialog: true }, '', url);
    else window.history.replaceState(window.history.state, '', url);
  };

  const open = (index: number) => {
    setOpenIndex(index);
    writeHash(index, 'push');
    pushedHistory.current = true;
  };

  const close = useCallback(() => {
    const returnTo = openIndex;
    setOpenIndex(null);
    if (pushedHistory.current) {
      // We added the history entry, so step back over it: the Back button and
      // the close button then behave the same way.
      pushedHistory.current = false;
      window.history.back();
    } else {
      // Arrived via a shared link: drop the hash without leaving the page.
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}#projects`);
    }
    if (returnTo !== null) requestAnimationFrame(() => cardRefs.current[returnTo]?.focus({ preventScroll: true }));
  }, [openIndex]);

  const step = useCallback((delta: number) => {
    setOpenIndex((i) => {
      if (i === null) return i;
      const nextIndex = (i + delta + projects.length) % projects.length;
      writeHash(nextIndex, 'replace');
      return nextIndex;
    });
  }, []);
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  // Browser Back / Forward: keep the dialog in sync with the URL.
  useEffect(() => {
    const onPop = () => {
      const i = indexFromHash(window.location.hash);
      if (i === null) pushedHistory.current = false;
      setOpenIndex(i);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Opened from a shared link: bring the section into view behind the dialog.
  useEffect(() => {
    if (openIndex !== null && !pushedHistory.current) {
      document.getElementById('projects')?.scrollIntoView({ block: 'start' });
    }
    // Only on first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
            onOpen={() => open(index)}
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
          <FiGithub aria-hidden="true" />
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
