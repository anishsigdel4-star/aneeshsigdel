/**
 * useScrollPosition — Reactive scroll position tracking.
 *
 * Usage example in an Astro client:script:
 *   import { onScroll, isScrolled } from '@hooks/useScrollPosition';
 *
 *   onScroll(({ y, direction, isScrolled }) => {
 *     navbar.classList.toggle('scrolled', isScrolled);
 *   });
 */

export interface ScrollState {
  x: number;
  y: number;
  direction: 'up' | 'down' | 'none';
  /** True when scrolled past the threshold (default: 10px) */
  isScrolled: boolean;
}

type ScrollCallback = (state: ScrollState) => void;

/**
 * Returns a function to unsubscribe from scroll events.
 */
export function onScroll(
  callback: ScrollCallback,
  threshold = 10
): () => void {
  let lastY = window.scrollY;

  const handler = () => {
    const y = window.scrollY;
    const x = window.scrollX;
    const direction: ScrollState['direction'] =
      y > lastY ? 'down' : y < lastY ? 'up' : 'none';
    const isScrolled = y > threshold;

    callback({ x, y, direction, isScrolled });
    lastY = y;
  };

  window.addEventListener('scroll', handler, { passive: true });
  return () => window.removeEventListener('scroll', handler);
}

/**
 * One-shot check: returns true if the page is scrolled past threshold.
 */
export function isScrolled(threshold = 10): boolean {
  if (typeof window === 'undefined') return false;
  return window.scrollY > threshold;
}
