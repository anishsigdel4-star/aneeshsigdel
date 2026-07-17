/**
 * Site-wide metadata constants.
 * Single source of truth for all site identity information.
 */

export const SITE = {
  name: 'Aneesh Sigdel',
  title: 'Aneesh Sigdel — Founder, Entrepreneur & Technology Leader',
  description:
    'Personal brand website of Aneesh Sigdel — founder, entrepreneur, project manager, and technology leader building impactful digital products.',
  url: 'https://aneeshsigdel.com.np',
  ogImage: '/og-default.png',
  locale: 'en_US',
  language: 'en',
  timezone: 'Asia/Kathmandu',
  author: {
    name: 'Aneesh Sigdel',
    email: 'hello@aneeshsigdel.com.np',
    twitter: '@aneeshsigdel',
  },
  social: {
    twitter: 'https://twitter.com/aneeshsigdel',
    linkedin: 'https://linkedin.com/in/aneeshsigdel',
    github: 'https://github.com/aneeshsigdel',
  },
  /** Used in robots.txt and sitemap */
  robots: {
    index: true,
    follow: true,
  },
} as const;

export type SiteConfig = typeof SITE;
