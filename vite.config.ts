import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      hmr: false,
    },
    build: {
      target: 'es2020',
      minify: 'esbuild',
      cssMinify: true,
      chunkSizeWarningLimit: 800,
      cssCodeSplit: true,
      assetsInlineLimit: 4096,
      sourcemap: false,
      reportCompressedSize: false,
      modulePreload: {
        resolveDependencies(_filename, deps) {
          return deps.filter(
            (dep) =>
              !dep.includes('vendor-pdf') &&
              !dep.includes('vendor-markdown') &&
              !dep.includes('vendor-anim') &&
              !dep.includes('vendor-swiper')
          );
        },
      },
      rollupOptions: {
        treeshake: true,
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              // Priority 1: Lucide Icons (must precede generic react check)
              if (id.includes('lucide-react')) {
                return 'vendor-icons';
              }
              // Priority 2: PDF.js (lazy-loaded only when previewing a CV PDF)
              if (id.includes('pdfjs-dist')) {
                return 'vendor-pdf';
              }
              // Priority 3: Swiper (only used in subpage UcpEliteNetworkSection)
              if (id.includes('/swiper/')) {
                return 'vendor-swiper';
              }
              // Priority 4: Markdown stack (only used inside lazy-loaded UcpChatbot)
              if (
                id.includes('react-markdown') ||
                id.includes('remark-') ||
                id.includes('micromark') ||
                id.includes('mdast') ||
                id.includes('hast') ||
                id.includes('unist') ||
                id.includes('vfile') ||
                id.includes('property-information') ||
                id.includes('decode-named-character-reference') ||
                id.includes('character-entities') ||
                id.includes('html-url-attributes') ||
                id.includes('stringify-entities') ||
                id.includes('ccount') ||
                id.includes('devlop') ||
                id.includes('zwitch') ||
                id.includes('estree-util') ||
                id.includes('trim-lines')
              ) {
                return 'vendor-markdown';
              }
              // Priority 5: React runtime
              if (
                id.includes('node_modules/react/') ||
                id.includes('node_modules/react-dom/') ||
                id.includes('node_modules/scheduler/')
              ) {
                return 'vendor-react';
              }
              // Priority 6: Framer Motion
              if (
                id.includes('framer-motion') ||
                id.includes('motion-dom') ||
                id.includes('motion-utils')
              ) {
                return 'vendor-motion';
              }
              // Priority 7: GSAP & Lenis smooth scroll
              if (id.includes('gsap') || id.includes('lenis')) {
                return 'vendor-anim';
              }
              // Priority 8: AI SDK
              if (id.includes('@google/genai')) {
                return 'vendor-genai';
              }
              return 'vendor';
            }
          },
        },
      },
    },
  };
});
