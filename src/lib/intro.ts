// Shared between the intro overlay and the hero, so the hero's entrance plays
// as the overlay lifts instead of finishing unseen underneath it.

const shouldPlay = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // A deep link should land on its content straight away
  if (window.location.hash) return false;
  return true;
};

/** Decided once per page load. */
export const introWillPlay = shouldPlay();

const EVENT = 'intro:reveal';
let revealed = !introWillPlay;

/** Called by the intro when the page underneath starts to show (or it was skipped). */
export const markIntroRevealed = () => {
  if (revealed) return;
  revealed = true;
  window.dispatchEvent(new Event(EVENT));
};

export const isIntroRevealed = () => revealed;

export const onIntroRevealed = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
