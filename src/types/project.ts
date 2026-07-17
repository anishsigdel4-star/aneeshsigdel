/**
 * Project TypeScript interfaces.
 * Mirrors the content collection schema in src/content/config.ts.
 */

export type ProjectStatus = 'active' | 'completed' | 'archived' | 'coming-soon';

export interface ProjectFrontmatter {
  title: string;
  description: string;
  summary: string;
  status: ProjectStatus;
  startDate: Date;
  endDate?: Date;
  tags: string[];
  techStack: string[];
  coverImage?: string;
  coverImageAlt?: string;
  externalUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  draft?: boolean;
  order?: number;
}

export interface Project {
  id: string;
  slug: string;
  body: string;
  collection: 'projects';
  data: ProjectFrontmatter;
}
