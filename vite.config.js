import { glob } from 'glob';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import SortCss from 'postcss-sort-media-queries';
import { defineConfig } from 'vite';
import FullReload from 'vite-plugin-full-reload';
import injectHTML from 'vite-plugin-html-inject';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const sourceRoot = resolve(projectRoot, 'src');

export default defineConfig(({ command }) => {
  return {
    // base для GitHub Pages береться з назви репозиторію під час деплою;
    // локально (без GITHUB_REPOSITORY) — '/'
    base: process.env.GITHUB_REPOSITORY
      ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
      : '/',
    define: {
      [command === 'serve' ? 'global' : '_global']: {},
    },
    root: 'src',
    publicDir: resolve(projectRoot, 'public'),
    build: {
      sourcemap: true,
      rollupOptions: {
        // підхоплює будь-який src/*.html — мультисторінковість «безкоштовно»
        input: glob.sync('*.html', { cwd: sourceRoot, absolute: true }),
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              return 'vendor';
            }
          },
          entryFileNames: chunkInfo => {
            if (chunkInfo.name === 'commonHelpers') {
              return 'commonHelpers.js';
            }
            return '[name].js';
          },
          assetFileNames: assetInfo => {
            if (assetInfo.name && assetInfo.name.endsWith('.html')) {
              return '[name].[ext]';
            }
            return 'assets/[name]-[hash][extname]';
          },
        },
      },
      outDir: '../dist',
      emptyOutDir: true,
    },
    plugins: [
      injectHTML(),
      FullReload(['./src/**/**.html']),
      SortCss({
        sort: 'mobile-first',
      }),
    ],
  };
});
