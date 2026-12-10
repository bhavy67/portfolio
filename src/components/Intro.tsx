import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/*
  First-visit intro: "/bhavy" types out in the middle of the screen, then
  flies into the navbar logo while the page rises in underneath.

  - The site is rendered behind this overlay from the start, so nothing
    waits on the animation.
  - Plays once per tab session; any click, key, scroll or touch skips it.
  - Never shown with prefers-reduced-motion, or when the URL has a hash
    (a deep link should land on its content straight away).
*/

const SESSION_KEY = 'hasLoaded';
const NAME = 'bhavy';
const CHAR_AT = [180, 270, 340, 400, 480]; // ms; "b" a touch slower, like a person typing
const FLY_AT = 950;
const FLY_MS = 600;
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';

const shouldPlay = () => {
  if (typeof window === 'undefined') return false;
  if (sessionStorage.getItem(SESSION_KEY)) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.location.hash) return false;
  return true;
};

const Intro = () => {
  const [active, setActive] = useState(shouldPlay);
  const [typed, setTyped] = useState(0);
  const [flying, setFlying] = useState(false);
  const veilRef = useRef<HTMLDivElement>(null);
  const sigRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active) return;
    sessionStorage.setItem(SESSION_KEY, 'true');

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const timers: ReturnType<typeof setTimeout>[] = [];
    const animations: Animation[] = [];
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      animations.forEach((a) => a.cancel());
      document.body.style.overflow = overflow;
      setActive(false);
    };

    CHAR_AT.forEach((t, i) => timers.push(setTimeout(() => setTyped(i + 1), t)));

    timers.push(
      setTimeout(() => {
        setFlying(true);
        const sig = sigRef.current;
        const target = document.querySelector<HTMLElement>('[data-intro-target]');
        const veil = veilRef.current;
        const main = document.querySelector('main');

        // FLIP: measure where the navbar logo is right now and move/scale the
        // big signature onto it, so the hand-off is pixel-aligned.
        if (sig && target) {
          const from = sig.getBoundingClientRect();
          const to = target.getBoundingClientRect();
          const scale = to.height / from.height;
          animations.push(
            sig.animate(
              [
                { transform: 'translate(0, 0) scale(1)' },
                { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${scale})` },
              ],
              { duration: FLY_MS, easing: EASE, fill: 'forwards' },
            ),
          );
        }
        if (veil) {
          animations.push(
            veil.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], {
              duration: FLY_MS - 50,
              easing: EASE,
              fill: 'forwards',
            }),
          );
        }
        if (main) {
          animations.push(
            main.animate(
              [
                { transform: 'translateY(24px)', opacity: 0.4 },
                { transform: 'none', opacity: 1 },
              ],
              { duration: FLY_MS, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', delay: 50 },
            ),
          );
        }
      }, FLY_AT),
    );

    timers.push(setTimeout(finish, FLY_AT + FLY_MS + 30));

    const skip = () => finish();
    const opts = { once: true, passive: true } as const;
    window.addEventListener('pointerdown', skip, opts);
    window.addEventListener('keydown', skip, opts);
    window.addEventListener('wheel', skip, opts);
    window.addEventListener('touchstart', skip, opts);

    return () => {
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchstart', skip);
      timers.forEach(clearTimeout);
      animations.forEach((a) => a.cancel());
      document.body.style.overflow = overflow;
    };
  }, [active]);

  if (!active) return null;

  return createPortal(
    <div className="fixed inset-0 z-[70] pointer-events-none" aria-hidden="true">
      <div ref={veilRef} className="absolute inset-0 bg-gray-50 dark:bg-dark-950" />

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Same markup and type as the navbar logo, just larger, so it lands as an exact match */}
        <span
          ref={sigRef}
          className="flex items-baseline origin-top-left text-5xl sm:text-7xl leading-none select-none"
        >
          <span className="font-mono font-bold gradient-text leading-none pr-[1px] motion-safe:animate-[introSlash_300ms_ease-out_both]">
            /
          </span>
          <span className="font-mono font-semibold text-dark-900 dark:text-white tracking-tight leading-none">
            {NAME.slice(0, typed)}
          </span>
          {/* Kept in the layout while flying (just hidden) so the FLIP measurement stays valid */}
          <span
            className={`inline-block w-[3px] sm:w-1 h-[0.85em] ml-1 self-center bg-primary-500 ${
              flying ? 'opacity-0' : 'animate-[introBlink_1s_steps(1)_infinite]'
            }`}
          />
        </span>

        <p
          className={`mt-6 text-sm sm:text-base tracking-wide text-dark-500 dark:text-dark-400 transition-opacity duration-300 ${
            typed >= NAME.length && !flying ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Software Engineer · Ahmedabad
        </p>
      </div>
    </div>,
    document.body,
  );
};

export default Intro;
