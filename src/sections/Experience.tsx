import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { experiences } from '../data/personal';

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
  return (
    <section id="experience" className="section-container bg-dark-50 dark:bg-dark-900">
      <div className="text-center mb-12 md:mb-16">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Work <span className="gradient-text">Experience</span>
        </motion.h2>
        <motion.p
          className="text-dark-600 dark:text-dark-400 text-base sm:text-lg max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          What I owned, how complex it was, and what changed because of it.
        </motion.p>
      </div>

      <ol className="max-w-5xl mx-auto">
        {experiences.map((exp, index) => (
          <motion.li
            key={exp.id}
            className="grid gap-3 md:gap-10 md:grid-cols-[220px_1fr] py-8 md:py-10 border-t first:border-t-0 border-dark-200 dark:border-dark-700/80"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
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
