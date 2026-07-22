/**
 * Utility functions.
 * Shared helpers used across the entire project.
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ─── Class Merging ────────────────────────────────────────────────────────────

/**
 * Merge Tailwind CSS classes safely, handling conflicts.
 * Combines clsx (conditional classes) with tailwind-merge (conflict resolution).
 *
 * @example cn('px-4 py-2', isActive && 'bg-primary', 'px-6') → 'py-2 bg-primary px-6'
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ─── Date Formatting ─────────────────────────────────────────────────────────

/**
 * Format a date to a human-readable string.
 *
 * @example formatDate(new Date('2024-01-15')) → 'January 15, 2024'
 */
export function formatDate(
  date: Date | string,
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', options);
}

/**
 * Format a date to ISO 8601 string for meta tags.
 *
 * @example formatDateISO(new Date('2024-01-15')) → '2024-01-15T00:00:00.000Z'
 */
export function formatDateISO(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toISOString();
}

/**
 * Return a relative time string (e.g. '3 days ago', '2 months ago').
 */
export function relativeDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffYears > 0) return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
  if (diffMonths > 0) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffMins > 0) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  return 'just now';
}

// ─── String Utilities ─────────────────────────────────────────────────────────

/**
 * Convert a string to a URL-safe slug.
 *
 * @example slugify('Hello World!') → 'hello-world'
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate a string to a maximum length, appending ellipsis if needed.
 *
 * @example truncate('Hello World', 8) → 'Hello...'
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3).trimEnd() + '...';
}

/**
 * Capitalize the first letter of a string.
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ─── Reading Time ─────────────────────────────────────────────────────────────

/**
 * Estimate reading time for a given body of text.
 * Assumes average reading speed of 200 words per minute.
 *
 * @returns Reading time in minutes (minimum 1)
 */
export function readingTime(content: string, wpm = 200): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wpm));
}

// ─── URL Utilities ────────────────────────────────────────────────────────────

/**
 * Build an absolute URL from a relative path and base URL.
 *
 * @example absoluteUrl('/blog/hello-world', 'https://www.anishsigdel.info.np') → 'https://www.anishsigdel.info.np/blog/hello-world'
 */
export function absoluteUrl(path: string, base: string): string {
  return new URL(path, base).toString();
}
