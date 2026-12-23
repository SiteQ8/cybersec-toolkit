import { readFileSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// The notes belong to one address, so the port does not change by itself.
const address = { port: 5173, strictPort: true };

const workspace: Plugin = {
  name: 'workspace',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace('<!-- workspace -->', '<script type="module" src="/src/main.tsx"></script>'),
  },
  // The notice and the tour are a plain script, which a build leaves out.
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'about/guide.js', source: readFileSync('about/guide.js') });
    this.emitFile({ type: 'asset', fileName: 'about/mark.svg', source: readFileSync('about/mark.svg') });
  },
};

export default defineConfig({ base: './', plugins: [react(), workspace], server: address, preview: address });
