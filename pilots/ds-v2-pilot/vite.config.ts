import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// dist/index.html 을 file:// 로 직접 열 수 있게 한다: module/crossorigin 속성은 file:// 에서 CORS로 막힌다.
function fileProtocolFriendly(): Plugin {
  return {
    name: 'file-protocol-friendly',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html.replace(/ type="module"/g, ' defer').replace(/ crossorigin/g, ''),
    },
  };
}

// base './' 로 빌드해 dist/index.html 을 파일로 직접 열어도 동작한다(해시 화면 전환).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), fileProtocolFriendly()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
  server: { fs: { allow: ['../..'] } },
});
