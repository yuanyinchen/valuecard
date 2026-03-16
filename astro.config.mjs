// @ts-check
import { defineConfig } from 'astro/config';
import path from 'path';
import { fileURLToPath } from 'url';

import tailwindcss from '@tailwindcss/vite';
import yaml from '@modyfi/vite-plugin-yaml';
import remarkGithubBlockquoteAdmonitions from 'remark-github-beta-blockquote-admonitions';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** 监听 content 目录，修改 .md 后触发整页重载 */
function watchContentReload() {
  return {
    name: 'watch-content-reload',
    configureServer(server) {
      const contentDir = path.resolve(__dirname, 'src/content');
      server.watcher.add(contentDir);
      server.watcher.on('change', (file) => {
        if (file.includes('src/content') && (file.endsWith('.md') || file.endsWith('.mdx'))) {
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}

// https://astro.build/config
export default defineConfig({
  markdown: {
    remarkPlugins: [
      [
        remarkGithubBlockquoteAdmonitions,
        {
          classNameMaps: {
            block: (title) => ['admonition', `admonition-${String(title).toLowerCase()}`],
            title: 'admonition-title',
          },
        },
      ],
    ],
  },
  vite: {
    plugins: [yaml(), tailwindcss(), watchContentReload()],
    build: {
      assetsInlineLimit: 10240, // 10KB - inline card-prose chunk (~5.5KB) to remove render-blocking request
    },
  },
  server: {
    port: 4322,
    host: true, // 监听 0.0.0.0，支持手机通过局域网 IP 访问
  },
  integrations: []
});