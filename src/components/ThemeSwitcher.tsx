import { FiSun, FiMoon, FiMonitor } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import type { ColorMode } from '../context/ThemeContext';

const options: { mode: ColorMode; label: string; Icon: typeof FiSun }[] = [
  { mode: 'light', label: 'Light', Icon: FiSun },
  { mode: 'dark', label: 'Dark', Icon: FiMoon },
  { mode: 'system', label: 'System', Icon: FiMonitor },
];

// A three-way segmented control, like the appearance picker in macOS settings.
// Radio semantics: one choice, arrow keys move between options.
const ThemeSwitcher = () => {
  const { mode, setMode } = useTheme();

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = options.findIndex((o) => o.mode === mode);
    const next = options[(i + step + options.length) % options.length];
    setMode(next.mode);
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-mode="${next.mode}"]`)?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Appearance"
      onKeyDown={onKeyDown}
      className="relative flex items-center p-0.5 rounded-full bg-dark-900/[0.05] dark:bg-white/[0.08]"
    >
      {options.map(({ mode: m, label, Icon }) => {
        const active = m === mode;
        return (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            data-mode={m}
            tabIndex={active ? 0 : -1}
            onClick={() => setMode(m)}
            className={`grid place-items-center w-7 h-7 rounded-full transition-[color,background-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
              active
                ? 'bg-white text-dark-900 shadow-[0_1px_3px_rgb(0_0_0/0.12)] dark:bg-dark-600 dark:text-white'
                : 'text-dark-500 can-hover:hover:text-dark-900 dark:text-dark-400 dark:can-hover:hover:text-white'
            }`}
          >
            <Icon size={14} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
};

export default ThemeSwitcher;
