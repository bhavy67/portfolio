import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiCheck, FiChevronDown, FiExternalLink, FiGithub } from 'react-icons/fi';
import { projects } from '../data/projects';

type Project = (typeof projects)[number];

const VISIBLE_TECH = 3;

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const detailsId = useId();

  const isRepoOnly = project.liveLabel === 'View on GitHub';
  // Show a separate source link only when it points somewhere other than the main link.
  const showSourceLink = Boolean(project.githubUrl) && project.githubUrl !== project.liveUrl;
  const visibleTech = expanded ? project.technologies : project.technologies.slice(0, VISIBLE_TECH);
  const hiddenTechCount = project.technologies.length - VISIBLE_TECH;

  return (
    <motion.article
      // "position" animates siblings sliding when a card grows, without scaling text.
      layout={reduceMotion ? false : 'position'}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="card overflow-hidden group flex flex-col"
    >
      {/* Image — duplicate of the title link, so hidden from keyboard and screen readers */}
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="relative block h-52 overflow-hidden bg-dark-900"
      >
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </a>

      <div className="p-4 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-block px-2 sm:px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-medium">
            {project.category}
          </span>
          <span className="text-xs text-dark-500">{project.date}</span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-dark-900 dark:text-white mb-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {project.title}
          </a>
        </h3>

        <p
          className={`text-dark-600 dark:text-dark-400 text-xs sm:text-sm mb-4 ${
            expanded ? '' : 'line-clamp-3 min-h-[3lh]'
          }`}
        >
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-1.5 sm:gap-2 mb-4" aria-label="Technologies">
          {visibleTech.map((tech) => (
            <li
              key={tech}
              className="px-2 py-0.5 sm:py-1 rounded bg-dark-100 dark:bg-dark-700 text-dark-700 dark:text-dark-300 text-xs"
            >
              {tech}
            </li>
          ))}
          {!expanded && hiddenTechCount > 0 && (
            <li
              className="px-2 py-0.5 sm:py-1 rounded bg-dark-100 dark:bg-dark-700 text-dark-700 dark:text-dark-300 text-xs"
              aria-label={`and ${hiddenTechCount} more`}
            >
              +{hiddenTechCount}
            </li>
          )}
        </ul>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={detailsId}
              key="details"
              initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-500 dark:text-dark-400 mb-3">
                Highlights
              </h4>
              <ul className="space-y-2 mb-5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-xs sm:text-sm text-dark-700 dark:text-dark-300">
                    <FiCheck className="mt-0.5 shrink-0 text-primary-600 dark:text-primary-400" size={14} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions — pinned to the bottom so collapsed cards line up */}
        <div className="mt-auto pt-3 border-t border-dark-100 dark:border-dark-700 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-sm font-medium">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary-600 dark:text-primary-400 hover:underline"
            >
              {project.liveLabel}
              {isRepoOnly ? <FiGithub size={15} aria-hidden="true" /> : <FiExternalLink size={15} aria-hidden="true" />}
            </a>
            {showSourceLink && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-dark-600 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white"
                aria-label={`${project.title} source code on GitHub`}
              >
                <FiGithub size={15} aria-hidden="true" />
                Code
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={expanded ? detailsId : undefined}
            className="inline-flex items-center gap-1 text-sm font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            {expanded ? 'Less' : 'Details'}
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex"
            >
              <FiChevronDown size={16} aria-hidden="true" />
            </motion.span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Section Header */}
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
            Showcase of my best work and side projects
          </motion.p>
        </div>

        {/* items-start: expanding one card doesn't stretch the others in its row */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-start">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.a
            href="https://github.com/bhavy67"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiGithub />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
