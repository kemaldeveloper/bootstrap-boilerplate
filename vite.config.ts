import { resolve } from 'path';
import { viteStaticCopy } from 'vite-plugin-static-copy';

const __dirname = resolve();

export default {
  root: resolve(__dirname, 'src'),
  plugins: [
    viteStaticCopy({
      targets: [
        {
          src: 'assets/**/*',
          dest: 'assets',
        },
      ],
    }),
  ],
  build: {
    // sourcemap: true,
    outDir: '../dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        about: resolve(__dirname, 'src/about.html'),
      },
    },
  },
  server: {
    port: 8080,
  },
  css: {
    devSourcemap: true,
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['import', 'mixed-decls', 'color-functions', 'global-builtin'],
      },
    },
  },
};

