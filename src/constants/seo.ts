/**
 * SEO defaults.
 * Used as fallbacks in the SEO component when page-level props are absent.
 */

import { SITE } from './site';

export const SEO_DEFAULTS = {
  titleTemplate: `%s — ${SITE.name}`,
  titleFallback: SITE.title,
  description: SITE.description,
  ogType: 'website' as const,
  ogImage: SITE.ogImage,
  ogImageAlt: `${SITE.name} — Open Graph Image`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image' as const,
  twitterSite: SITE.author.twitter,
  twitterCreator: SITE.author.twitter,
  canonicalBase: SITE.url,
} as const;
