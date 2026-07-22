/**
 * Site-wide metadata constants.
 * Single source of truth for all site identity information.
 */

export const SITE = {
  name: 'Er. Anish Sigdel',
  title: 'Er. Anish Sigdel — Civil Engineer, Entrepreneur & Tech Leader',
  description:
    'Personal website of Er. Anish Sigdel — Civil Engineer, MBA specializing in Project Management, CEO of Khelkunja Arena, and Full-Stack Developer based in Pokhara, Nepal.',
  url: 'https://www.anishsigdel.info.np',
  ogImage: '/images/card-banner.png',
  locale: 'en_US',
  language: 'en',
  timezone: 'Asia/Kathmandu',
  author: {
    name: 'Er. Anish Sigdel',
    email: 'er.anish.nnp@gmail.com',
    phone: '+9779856024665',
    twitter: '@anishsigdel',
  },
  social: {
    twitter: 'https://twitter.com/anishsigdel',
    linkedin: 'https://linkedin.com/in/anishsigdel',
    github: 'https://github.com/anishsigdel',
    youtube: 'https://www.youtube.com/@aneeshsigdel',
  },
  /** Used in robots.txt and sitemap */
  robots: {
    index: true,
    follow: true,
  },
} as const;

export type SiteConfig = typeof SITE;
