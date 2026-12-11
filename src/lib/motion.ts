// One motion language for the whole site. Every reveal uses the same curve,
// duration and distance, so sections feel designed together rather than
// assembled. Only transform and opacity are animated (compositor-only, so it
// stays smooth on mid-range phones), and every reveal plays once.

/** Long, soft deceleration: things arrive quickly and settle gently. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  /** Taps, toggles, colour changes. */
  quick: 0.2,
  /** Content entering the viewport. */
  reveal: 0.7,
  /** Large type (hero name, headlines). */
  hero: 0.9,
} as const;

/** Gap between siblings in a staggered reveal. */
export const STAGGER = 0.06;

/** Rise distance: a little shorter on phones, where the viewport is shorter too. */
export const REVEAL_Y =
  typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches ? 24 : 16;

/** Spread onto a motion element: fades and rises in once when scrolled into view. */
export const revealIn = {
  initial: { opacity: 0, y: REVEAL_Y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
} as const;

export const reveal = (delay = 0) => ({ duration: DURATION.reveal, ease: EASE, delay });
