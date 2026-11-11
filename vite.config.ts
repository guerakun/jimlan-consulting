import { defineConfig } from 'vite';
export default defineConfig({
  build: { sourcemap: false, outDir: 'dist' },
  server: { host: '127.0.0.1' },
});
