import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '@constants/site';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const sortedPosts = posts.sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );

  return rss({
    title: `${SITE.name} — Blog`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    stylesheet: '/rss/styles.xsl',
    items: sortedPosts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
      author: post.data.author,
    })),
    customData: `
      <language>${SITE.language}</language>
      <managingEditor>${SITE.author.email} (${SITE.name})</managingEditor>
      <webMaster>${SITE.author.email} (${SITE.name})</webMaster>
      <copyright>© ${new Date().getFullYear()} ${SITE.name}</copyright>
      <ttl>60</ttl>
    `.trim(),
  });
}
