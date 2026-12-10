import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import { FiExternalLink, FiGitCommit, FiCode, FiFolder } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/personal';

type Repo = { name: string; html_url: string; pushed_at: string; language: string | null; fork: boolean };
type Stats = { latest: Repo | null; languages: string[]; repoCount: number };

const CACHE_KEY = 'gh-stats-v1';
const CACHE_MS = 30 * 60 * 1000;

const summarise = (repos: Repo[]): Stats => {
  const own = repos.filter((r) => !r.fork);
  const latest = [...own].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))[0] ?? null;
  const counts = new Map<string, number>();
  own.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1));
  const languages = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([l]) => l);
  return { latest, languages, repoCount: own.length };
};

// Public, unauthenticated GitHub API (60 requests/hour per visitor IP),
// cached per tab so navigating around the page doesn't refetch.
const readCache = (): Stats | null => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null');
    return cached && Date.now() - cached.at < CACHE_MS ? cached.stats : null;
  } catch {
    return null;
  }
};

// Public, unauthenticated GitHub API (60 requests/hour per visitor IP),
// cached per tab so navigating around the page doesn't refetch.
const useGitHubStats = (username: string) => {
  const [stats, setStats] = useState<Stats | null>(readCache);
  const [failed, setFailed] = useState(false);
  const hasStats = stats !== null;

  useEffect(() => {
    if (hasStats) return;
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((repos: Repo[]) => {
        const s = summarise(repos);
        setStats(s);
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), stats: s }));
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setFailed(true);
      });
    return () => ctrl.abort();
  }, [username, hasStats]);

  return { stats, failed };
};

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const timeAgo = (iso: string) => {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, secs] of steps) if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  return 'just now';
};

const StatCard = ({ icon: Icon, label, children }: { icon: IconType; label: string; children: ReactNode }) => (
  <div className="rounded-2xl p-5 bg-white dark:bg-dark-800/70 border border-dark-200 dark:border-dark-700/80">
    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-dark-500 dark:text-dark-400">
      <Icon aria-hidden="true" />
      {label}
    </div>
    <div className="mt-2 text-lg font-semibold text-dark-900 dark:text-white">{children}</div>
  </div>
);

const Skeleton = () => <span className="block h-6 w-28 rounded-md bg-dark-100 dark:bg-dark-700 animate-pulse" />;

const GitHubActivity = () => {
  const { currentTheme } = useTheme();
  const { stats, failed } = useGitHubStats(personalInfo.social.githubUsername);

  const calendarTheme = useMemo(() => {
    const hex = currentTheme.primary;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const bg = currentTheme.isDark ? 22 : 255;
    const blend = (amount: number): string => {
      const c = (v: number) => Math.round(bg + (v - bg) * amount).toString(16).padStart(2, '0');
      return `#${c(r)}${c(g)}${c(b)}`;
    };
    const scale: [string, string, string, string, string] = [blend(0.08), blend(0.25), blend(0.45), blend(0.7), hex];
    return { light: scale, dark: scale };
  }, [currentTheme]);

  const value = (node: ReactNode) => (stats ? node : failed ? <span className="text-dark-400">—</span> : <Skeleton />);

  return (
    <section id="activity" className="section-container">
      <div className="text-center mb-12 md:mb-14">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          GitHub <span className="gradient-text">Activity</span>
        </motion.h2>
        <motion.p
          className="text-dark-600 dark:text-dark-400 text-base sm:text-lg max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          What I've been building lately: a year of commits and side projects.
        </motion.p>
      </div>

      <motion.div
        className="grid gap-4 sm:gap-5 lg:grid-cols-[1fr_300px]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <div className="rounded-2xl p-4 sm:p-6 bg-white dark:bg-dark-800/70 border border-dark-200 dark:border-dark-700/80 min-w-0 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-3 mb-4 text-sm">
            <span className="font-semibold text-dark-900 dark:text-white">@{personalInfo.social.githubUsername}</span>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-primary-600 dark:text-primary-400 hover:underline"
            >
              View profile <FiExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
          {/*
            dir="rtl" on the scroller makes it start scrolled to the right on
            narrow screens, so the most recent months are visible first.
          */}
          <div dir="rtl" className="overflow-x-auto pb-2">
            <div dir="ltr" className="w-max min-w-full">
              <GitHubCalendar
                username={personalInfo.social.githubUsername}
                colorScheme={currentTheme.isDark ? 'dark' : 'light'}
                theme={calendarTheme}
                blockSize={12}
                blockMargin={4}
                fontSize={12}
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <StatCard icon={FiGitCommit} label="Latest push">
            {value(
              stats?.latest ? (
                <a href={stats.latest.html_url} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400">
                  {stats.latest.name}
                  <span className="block text-sm font-normal text-dark-500 dark:text-dark-400">{timeAgo(stats.latest.pushed_at)}</span>
                </a>
              ) : (
                '—'
              ),
            )}
          </StatCard>
          <StatCard icon={FiCode} label="Top languages">
            {value(stats?.languages.length ? stats.languages.join(' · ') : '—')}
          </StatCard>
          <StatCard icon={FiFolder} label="Public repositories">
            {value(stats?.repoCount)}
          </StatCard>
        </div>
      </motion.div>
    </section>
  );
};

export default GitHubActivity;
