import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiCpu, FiLock } from 'react-icons/fi';
import { SiHashnode, SiJavascript, SiReact } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { blogPosts, blogProfileUrl, blogTopics } from '../data/blogs';
import type { BlogPost, BlogTopic } from '../data/blogs';

const FEATURED_COUNT = 4;
const LIST_PREVIEW = 4;

const topicMeta: Record<BlogTopic, { icon: IconType; tint: string }> = {
  react: { icon: SiReact, tint: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300' },
  javascript: { icon: SiJavascript, tint: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300' },
  security: { icon: FiLock, tint: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300' },
  ai: { icon: FiCpu, tint: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300' },
};

const topicLabel = (id: BlogTopic) => blogTopics.find((t) => t.id === id)?.label ?? id;
const shortTopic: Record<BlogTopic, string> = { react: 'React', javascript: 'JavaScript', security: 'Security', ai: 'AI' };

// Dates are plain YYYY-MM-DD strings; format in UTC so no timezone shifts the day.
const fmt = (date: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
const fullDate = (d: string) => fmt(d, { month: 'short', day: 'numeric', year: 'numeric' });
const monthYear = (d: string) => fmt(d, { month: 'short', year: 'numeric' });

const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
const [lead, ...sidePosts] = posts.slice(0, FEATURED_COUNT);
const rest = posts.slice(FEATURED_COUNT);

const Meta = ({ post, latest = false }: { post: BlogPost; latest?: boolean }) => (
  <div className="flex items-center gap-2 text-xs sm:text-[13px] text-dark-500 dark:text-dark-400 whitespace-nowrap">
    <span className="px-2 py-0.5 rounded-full font-semibold bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300">
      {shortTopic[post.topic]}
    </span>
    <time dateTime={post.date}>{fullDate(post.date)}</time>
    <span aria-hidden="true">·</span>
    <span>{latest ? 'Latest' : `${post.readTime} min`}</span>
  </div>
);

const cardBase =
  'group relative overflow-hidden rounded-2xl bg-white dark:bg-dark-800/70 border border-dark-200 dark:border-dark-700/80 transition-[transform,box-shadow,border-color] duration-300 can-hover:hover:-translate-y-0.5 can-hover:hover:border-primary-400/60 dark:can-hover:hover:border-primary-500/40 can-hover:hover:shadow-[0_18px_40px_-22px_rgb(var(--tw-primary-500)/0.45)] motion-reduce:transform-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-500 has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-white dark:has-[:focus-visible]:ring-offset-dark-900';

// The link is stretched over the card, so the whole card is clickable
// while its accessible name stays just the article title.
const stretched = "focus:outline-none after:absolute after:inset-0 after:z-10 after:content-['']";

const LeadCard = ({ post }: { post: BlogPost }) => (
  <article className={`${cardBase} flex flex-col`}>
    <div className="aspect-video overflow-hidden border-b border-dark-100 dark:border-dark-700/80 bg-dark-100 dark:bg-dark-900">
      <img
        src={post.cover}
        alt=""
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-700 can-hover:group-hover:scale-[1.03] motion-reduce:transform-none"
      />
    </div>
    <div className="p-5 sm:p-7">
      <Meta post={post} latest />
      <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight leading-snug text-dark-900 dark:text-white">
        <a href={post.url} target="_blank" rel="noopener noreferrer" className={stretched}>
          {post.title}
        </a>
      </h3>
      <p className="mt-2 text-sm sm:text-base leading-relaxed text-dark-600 dark:text-dark-400 line-clamp-3">{post.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400">
        Read article <FiArrowUpRight aria-hidden="true" />
      </span>
    </div>
  </article>
);

const SideCard = ({ post }: { post: BlogPost }) => (
  <article className={`${cardBase} flex`}>
    <div className="w-32 sm:w-48 shrink-0 overflow-hidden border-r border-dark-100 dark:border-dark-700/80 bg-dark-100 dark:bg-dark-900">
      <img
        src={post.cover}
        alt=""
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-left transition-transform duration-700 can-hover:group-hover:scale-[1.04] motion-reduce:transform-none"
      />
    </div>
    <div className="min-w-0 p-4 sm:p-5 flex flex-col justify-center">
      <Meta post={post} />
      <h3 className="mt-2 text-[15px] sm:text-[17px] font-semibold leading-snug text-dark-900 dark:text-white line-clamp-3">
        <a href={post.url} target="_blank" rel="noopener noreferrer" className={stretched}>
          {post.title}
        </a>
      </h3>
    </div>
  </article>
);

const TopicCard = ({ topic, index }: { topic: BlogTopic; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const items = rest.filter((p) => p.topic === topic);
  const total = posts.filter((p) => p.topic === topic).length;
  const shown = expanded ? items : items.slice(0, LIST_PREVIEW);
  const hidden = items.length - shown.length;
  const { icon: Icon, tint } = topicMeta[topic];
  const listId = `topic-${topic}`;

  if (items.length === 0) return null;

  return (
    <motion.section
      aria-labelledby={`${listId}-title`}
      className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-dark-800/70 border border-dark-200 dark:border-dark-700/80"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <span className={`grid place-items-center w-9 h-9 rounded-xl ${tint}`} aria-hidden="true">
        <Icon size={17} />
      </span>
      <h3 id={`${listId}-title`} className="mt-3 flex items-baseline justify-between gap-2 font-semibold text-dark-900 dark:text-white">
        {topicLabel(topic)}
        <span className="text-xs font-medium text-dark-500 dark:text-dark-400 tabular-nums">
          {total} {total === 1 ? 'post' : 'posts'}
        </span>
      </h3>
      <ul id={listId} className="mt-3">
        {shown.map((post) => (
          <li key={post.slug} className="border-t border-dark-100 dark:border-dark-700/80">
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link block py-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <span className="block text-sm leading-snug text-dark-700 dark:text-dark-200 can-hover:group-hover/link:text-primary-600 dark:can-hover:group-hover/link:text-primary-400 transition-colors">
                {post.title}
              </span>
              <span className="mt-1 block text-xs text-dark-500 dark:text-dark-400">
                <time dateTime={post.date}>{monthYear(post.date)}</time> · {post.readTime} min
              </span>
            </a>
          </li>
        ))}
      </ul>
      {(hidden > 0 || expanded) && items.length > LIST_PREVIEW && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={listId}
          className="mt-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
        >
          {expanded ? 'Show less' : `Show ${hidden} more`}
        </button>
      )}
    </motion.section>
  );
};

const Blogs = () => {
  return (
    <section id="blogs" className="section-container">
      <div className="text-center mb-12 md:mb-14">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Latest <span className="gradient-text">Writing</span>
        </motion.h2>
        <motion.p
          className="text-dark-600 dark:text-dark-400 text-base sm:text-lg max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {posts.length} articles on how React, JavaScript engines, auth and AI tooling work under the hood.
        </motion.p>
      </div>

      {/* Latest four: one lead story, three alongside */}
      <motion.div
        className="grid gap-4 sm:gap-5 lg:grid-cols-[1.35fr_1fr]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {lead && <LeadCard post={lead} />}
        <div className="grid gap-4 sm:gap-5 content-start lg:grid-rows-3 lg:content-stretch">
          {sidePosts.map((post) => (
            <SideCard key={post.slug} post={post} />
          ))}
        </div>
      </motion.div>

      {/* Everything else, grouped by topic */}
      <div className="mt-10 sm:mt-12 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4 items-start">
        {blogTopics.map((t, i) => (
          <TopicCard key={t.id} topic={t.id} index={i} />
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href={blogProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex items-center gap-2"
        >
          <SiHashnode aria-hidden="true" />
          All articles on Hashnode
        </a>
      </div>
    </section>
  );
};

export default Blogs;
