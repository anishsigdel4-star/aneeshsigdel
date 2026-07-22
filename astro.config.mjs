// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
// import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // ─── Site URL ─────────────────────────────────────────────────────────────
  site: 'https://www.anishsigdel.info.np',

  // ─── Output ───────────────────────────────────────────────────────────────
  // 'hybrid' allows most pages as static with opt-in SSR
  output: 'static',

  // ─── Adapter (Cloudflare Pages) ───────────────────────────────────────────
  // Uncomment when deploying to Cloudflare. For pure static, comment this out.
  // adapter: cloudflare({
  //   imageService: 'cloudflare',
  //   platformProxy: { enabled: true },
  // }),

  // ─── Integrations ─────────────────────────────────────────────────────────
  integrations: [
    // MDX — enable .mdx files for blog + projects
    mdx({
      syntaxHighlight: 'shiki',
      shikiConfig: {
        // Premium dark theme for code blocks
        theme: 'github-dark-dimmed',
        langs: [],
        wrap: false,
      },
      remarkPlugins: [],
      rehypePlugins: [],
      // Expose frontmatter as props
      optimize: true,
    }),

    // Sitemap — auto-generated from all pages
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      customPages: [],
      serialize(item) {
        // Boost homepage priority
        if (item.url === 'https://www.anishsigdel.info.np/') {
          return { ...item, priority: 1.0 };
        }
        // Boost blog/projects
        if (item.url.includes('/blog/') || item.url.includes('/projects/')) {
          return { ...item, priority: 0.8 };
        }
        return item;
      },
    }),
  ],

  // ─── Vite Config ──────────────────────────────────────────────────────────
  vite: {
    plugins: [
      // Tailwind CSS v4 via Vite plugin (no tailwind.config.js needed)
      tailwindcss(),
    ],
    build: {
      // Optimize bundle size
      cssCodeSplit: true,
      rollupOptions: {},
    },
  },

  // ─── Prefetch ─────────────────────────────────────────────────────────────
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },

  // ─── Image Optimization ───────────────────────────────────────────────────
  image: {
    // Use Astro's built-in image service
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },

  // ─── Markdown ─────────────────────────────────────────────────────────────
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      theme: 'github-dark-dimmed',
    },
  },

  // ─── Experimental ─────────────────────────────────────────────────────────
  experimental: {
    // Content Layer (stable in v5+)
    contentIntellisense: true,
  },
});
