import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

const htmlFiles = fs.readdirSync('./src')
  .filter(file => file.endsWith('.html'))
  .reduce((entries, file) => {
    const name = file.replace('.html', '');
    entries[name] = resolve(__dirname, 'src', file);
    return entries;
  }, {});

/** Inline before `</head>` so the preloader covers the page while Vite loads CSS via JS (avoids FOUC). */
function criticalCssPlugin() {
  const criticalStyle = `
    <style id="tourly-critical-preload">
      #preloader {
        position: fixed;
        inset: 0;
        z-index: 9999999;
        background: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      /* Bootstrap visually-hidden — قبل تحميل bootstrap كانت كلمة Loading تبان */
      #preloader .visually-hidden {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        padding: 0 !important;
        margin: -1px !important;
        overflow: hidden !important;
        clip: rect(0, 0, 0, 0) !important;
        white-space: nowrap !important;
        border: 0 !important;
      }
      /* نفس منطق Bootstrap spinner-grow */
      #preloader .spinner-grow {
        display: inline-block;
        width: 2rem;
        height: 2rem;
        vertical-align: -0.125em;
        color: #0d6efd;
        background-color: currentColor;
        border-radius: 50%;
        opacity: 0;
        animation: tourly-spinner-grow 0.75s linear infinite;
      }
      @keyframes tourly-spinner-grow {
        0% { transform: scale(0); }
        50% { opacity: 1; }
        100% { transform: scale(1); opacity: 0; }
      }
    </style>`;

  return {
    name: 'tourly-critical-css',
    transformIndexHtml(html) {
      if (html.includes('id="tourly-critical-preload"')) return html;
      return html.replace(/<\/head>/i, `${criticalStyle}\n</head>`);
    },
  };
}

export default defineConfig({
  root: resolve(__dirname, 'src'),
  base: './',
  plugins: [criticalCssPlugin()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: htmlFiles
    }
  },
  server: {
    port: 8000,
    /* يقلل مشاكل localhost / IPv6 في بعض المتصفحات (مثل Brave) */
    host: '127.0.0.1',
  },
  css: {
    preprocessorOptions: {
       scss: {
         silenceDeprecations: [
           'import',
           'mixed-decls',
           'color-functions',
           'global-builtin',
           'legacy-js-api',
         ],
       },
    },
 },
});