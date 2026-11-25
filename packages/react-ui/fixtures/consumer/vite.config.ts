import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/**
 * Writes dist/modules.json: every module id that went into the bundle.
 * scripts/check-bundle.mjs reads it to prove React is bundled exactly once.
 */
function moduleManifest(): Plugin {
  return {
    name: 'module-manifest',
    apply: 'build',
    generateBundle(_options, bundle) {
      const ids = new Set<string>();
      for (const chunk of Object.values(bundle)) {
        if (chunk.type === 'chunk') for (const id of chunk.moduleIds) ids.add(id);
      }
      // Emitted as a build asset so it also works on a clean build (no dist/ yet).
      this.emitFile({
        type: 'asset',
        fileName: 'modules.json',
        source: JSON.stringify([...ids].sort(), null, 2),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), moduleManifest()],
  build: { outDir: 'dist', emptyOutDir: true },
  test: { environment: 'jsdom', globals: true, include: ['src/**/*.test.tsx'] },
});
