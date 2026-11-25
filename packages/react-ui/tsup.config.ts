import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  target: 'es2022',
  // React stays a peer: never bundle it.
  external: ['react', 'react-dom', 'react/jsx-runtime'],
});
