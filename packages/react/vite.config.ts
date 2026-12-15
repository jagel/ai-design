import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Library build: ESM only, every dependency external (react, Phosphor, the CSS package).
export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index' },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@phosphor-icons\//, /^@jagel\//],
    },
    sourcemap: true,
    emptyOutDir: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['test/setup.ts'],
  },
});
