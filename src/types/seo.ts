/**
 * SEO-related TypeScript interfaces.
 * All SEO components accept these props for maximum composability.
 */

export interface SEOProps {
  /** Page title — will be combined with the site title */
  title: string;
  /** Page description (max 160 chars) */
  description: string;
  /** Canonical URL override (defaults to current URL) */
  canonical?: string;
  /** Open Graph image override */
  ogImage?: string;
  /** Open Graph image alt text */
  ogImageAlt?: string;
  /** Page type for Open Graph (defaults to 'website') */
  ogType?: 'website' | 'article' | 'profile';
  /** Twitter card type */
  twitterCard?: 'summary' | 'summary_large_image';
  /** Article-specific publish date */
  publishedTime?: string;
  /** Article-specific modified date */
  modifiedTime?: string;
  /** Article author */
  author?: string;
  /** Article tags/keywords */
  tags?: string[];
  /** Prevent search engine indexing */
  noindex?: boolean;
  /** Prevent search engine following links */
  nofollow?: boolean;
}

export interface StructuredDataPerson {
  '@type': 'Person';
  name: string;
  url: string;
  image?: string;
  jobTitle?: string;
  description?: string;
  sameAs?: string[];
  email?: string;
}

export interface StructuredDataWebSite {
  '@type': 'WebSite';
  name: string;
  url: string;
  description?: string;
  author?: StructuredDataPerson;
}

export interface StructuredDataArticle {
  '@type': 'Article' | 'BlogPosting';
  headline: string;
  description?: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  author?: StructuredDataPerson;
  image?: string;
  keywords?: string[];
}

export interface StructuredDataBreadcrumb {
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

export type StructuredData =
  | StructuredDataPerson
  | StructuredDataWebSite
  | StructuredDataArticle
  | StructuredDataBreadcrumb;
