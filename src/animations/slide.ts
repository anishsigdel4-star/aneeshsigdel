/**
 * Slide animation variants for Motion (motion.dev).
 *
 * Usage:
 *   import { slideInLeft, slideInRight, slideUp } from '@animations/slide';
 */

import type { Variants } from 'motion/react';

// ─── Slide In Left ────────────────────────────────────────────────────────────

export const slideInLeft: Variants = {
  hidden: { x: '-100%', opacity: 0 },
  visible: {
    x: '0%',
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    x: '-100%',
    opacity: 0,
    transition: { duration: 0.35, ease: 'easeIn' },
  },
};

// ─── Slide In Right ───────────────────────────────────────────────────────────

export const slideInRight: Variants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: '0%',
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.35, ease: 'easeIn' },
  },
};

// ─── Slide Up ─────────────────────────────────────────────────────────────────

export const slideUp: Variants = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    y: '100%',
    opacity: 0,
    transition: { duration: 0.35, ease: 'easeIn' },
  },
};

// ─── Slide Down ───────────────────────────────────────────────────────────────

export const slideDown: Variants = {
  hidden: { y: '-100%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    y: '-100%',
    opacity: 0,
    transition: { duration: 0.35, ease: 'easeIn' },
  },
};
