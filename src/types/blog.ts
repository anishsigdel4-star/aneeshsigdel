/**
 * Blog post TypeScript interfaces.
 * Mirrors the content collection schema in src/content/config.ts.
 */

export interface BlogFrontmatter {
  title: string;
  description: string;
  publishedAt: Date;
  updatedAt?: Date;
  author: string;
  tags: string[];
  coverImage?: string;
  coverImageAlt?: string;
  featured?: boolean;
  draft?: boolean;
  readingTime?: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  body: string;
  collection: 'blog';
  data: BlogFrontmatter;
}
