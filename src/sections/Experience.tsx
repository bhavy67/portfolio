import { Fragment, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experiences } from '../data/personal';
import { revealIn, reveal, STAGGER } from '../lib/motion';

// Renders **bold** segments inside an achievement string.
const Rich = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={i} className="font-semibold text-dark-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    )}
  </>
);

const Experience = () => {
  // A hairline beside the roles that draws itself as you read down the timeline
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.75', 'end 0.6'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="section-container bg-dark-50 dark:bg-dark-900">
      <div className="text-center mb-12 md:mb-16">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          {...revealIn}
          transition={reveal()}
        >
          Work <span className="gradient-text">Experience</span>
        </motion.h2>
        <motion.p
          className="text-dark-600 dark:text-dark-400 text-base sm:text-lg max-w-2xl mx-auto px-4"
          {...revealIn}
          transition={reveal(0.08)}
        >
          What I owned, how complex it was, and what changed because of it.
        </motion.p>
      </div>

      <ol ref={listRef} className="relative max-w-5xl mx-auto pl-5 md:pl-10">
        <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-px bg-dark-200 dark:bg-dark-700/80" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: progress }}
          className="absolute left-0 top-0 bottom-0 w-px origin-top bg-primary-500 motion-reduce:hidden"
        />
        {experiences.map((exp, index) => (
          <motion.li
            key={exp.id}
            className="grid gap-3 md:gap-10 md:grid-cols-[220px_1fr] py-8 md:py-10 border-t first:border-t-0 border-dark-200 dark:border-dark-700/80"
            {...revealIn}
            transition={reveal(index * STAGGER)}
          >
            {/* Left rail: when / where */}
            <div className="md:pt-1">
              <p className="text-sm text-dark-500 dark:text-dark-400 tabular-nums">{exp.duration}</p>
              <p className="mt-1 text-base sm:text-lg font-semibold text-dark-900 dark:text-white">{exp.company}</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">
                {exp.location} · {exp.type}
              </p>
            </div>

            {/* Role and impact */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-dark-900 dark:text-white">
                {exp.position}
              </h3>
              {exp.description && (
                <p className="mt-1.5 text-[15px] leading-relaxed text-dark-600 dark:text-dark-400">{exp.description}</p>
              )}
              <ul className="mt-4 space-y-3">
                {exp.achievements.map((point) => (
                  <li
                    key={point}
                    className="relative pl-5 text-[15px] leading-relaxed text-dark-700 dark:text-dark-300 before:absolute before:left-0.5 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary-500"
                  >
                    <Rich text={point} />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] text-dark-500 dark:text-dark-400">
                <span className="sr-only">Technologies: </span>
                {exp.technologies.join(' · ')}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
