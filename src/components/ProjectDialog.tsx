import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiGithub, FiX } from 'react-icons/fi';
import type { projects } from '../data/projects';

export type Project = (typeof projects)[number];

type Props = {
  project: Project | null;
  position: number; // 1-based, for the "2 / 6" counter
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ProjectDialog = ({ project, position, total, onClose, onPrev, onNext }: Props) => {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragControls = useDragControls();
  const isOpen = project !== null;

  // Mobile bottom sheet: pulling the handle down far or fast enough dismisses it.
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 120 || info.velocity.y > 600) onClose();
  };

  // Lock page scroll while open; pad for the scrollbar so the page doesn't shift.
  useEffect(() => {
    if (!isOpen) return;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    // The page behind is unreachable for screen readers and pointer/keyboard
    // while the dialog is open (aria-modal alone is not honoured everywhere).
    const root = document.getElementById('root');
    root?.setAttribute('inert', '');
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      root?.removeAttribute('inert');
    };
  }, [isOpen]);

  // Move focus into the dialog on open, and reset scroll when switching projects.
  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollTo({ top: 0 });
  }, [project]);

  // Keyboard: Esc closes, ←/→ switch projects, Tab stays inside the dialog.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
      else if (e.key === 'Tab' && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, onPrev, onNext]);

  const showSource = project && project.githubUrl && project.githubUrl !== project.liveUrl;
  const isRepoOnly = project?.liveLabel === 'View on GitHub';

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.98 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            drag={reduceMotion ? false : 'y'}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.7 }}
            onDragEnd={onDragEnd}
            className="relative w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-700 shadow-2xl"
          >
            {/* Drag handle — mobile bottom sheet only */}
            <div
              className="sm:hidden flex justify-center pt-2 pb-1 touch-none cursor-grab active:cursor-grabbing bg-white dark:bg-dark-900"
              onPointerDown={(e) => dragControls.start(e)}
              aria-hidden="true"
            >
              <span className="w-10 h-1.5 rounded-full bg-dark-300 dark:bg-dark-600" />
            </div>

            {/* Top bar — sticky so close/prev/next stay reachable while scrolling */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md border-b border-dark-100 dark:border-dark-800">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onPrev}
                  className="p-2 rounded-full text-dark-600 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                  aria-label="Previous project"
                >
                  <FiChevronLeft size={18} />
                </button>
                <span className="text-xs tabular-nums text-dark-500 dark:text-dark-400 min-w-[3ch] text-center" aria-live="polite">
                  {position} / {total}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  className="p-2 rounded-full text-dark-600 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                  aria-label="Next project"
                >
                  <FiChevronRight size={18} />
                </button>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-dark-600 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                aria-label="Close project details"
              >
                <FiX size={18} />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <div className="px-4 sm:px-8 pt-5 sm:pt-6">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshots`}
                    className="w-full aspect-[3/2] object-cover rounded-2xl border border-dark-100 dark:border-dark-800"
                  />
                </div>

                <div className="px-4 sm:px-8 pt-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-dark-500 dark:text-dark-400 mb-2">
                    <span className="text-primary-600 dark:text-primary-400">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.date}</span>
                  </div>
                  <h3 id="project-dialog-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-dark-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-base sm:text-lg text-dark-600 dark:text-dark-300">{project.tagline}</p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600 hover:bg-primary-700 text-on-primary text-sm font-medium transition-colors"
                    >
                      {isRepoOnly ? <FiGithub size={16} aria-hidden="true" /> : null}
                      {project.liveLabel}
                      {!isRepoOnly && <FiArrowUpRight size={16} aria-hidden="true" />}
                    </a>
                    {showSource && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-dark-200 dark:border-dark-700 text-dark-700 dark:text-dark-200 hover:bg-dark-50 dark:hover:bg-dark-800 text-sm font-medium transition-colors"
                      >
                        <FiGithub size={16} aria-hidden="true" />
                        Source
                      </a>
                    )}
                  </div>

                  <p className="mt-6 text-sm sm:text-base leading-relaxed text-dark-700 dark:text-dark-300">
                    {project.description}
                  </p>

                  <h4 className="mt-8 mb-3 text-xs font-semibold uppercase tracking-wider text-dark-500 dark:text-dark-400">
                    Highlights
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {project.features.map((feature, i) => (
                      <li
                        key={feature}
                        className="flex gap-3 p-3 rounded-xl bg-dark-50 dark:bg-dark-800/60 text-sm text-dark-700 dark:text-dark-300"
                      >
                        <span className="shrink-0 w-6 h-6 rounded-full grid place-items-center text-[11px] font-semibold tabular-nums bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300">
                          {i + 1}
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-8 mb-3 text-xs font-semibold uppercase tracking-wider text-dark-500 dark:text-dark-400">
                    Built with
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="px-3 py-1 rounded-full border border-dark-200 dark:border-dark-700 text-xs text-dark-700 dark:text-dark-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default ProjectDialog;
