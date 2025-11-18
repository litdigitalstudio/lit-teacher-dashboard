import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    coverage: {
      exclude: [
        'src/client/**',
        'dist/**',
        'node_modules/**',
        'vitest.setup.ts',
        'eslint.config.js',
        'vite.config.*',
        'vitest.config.*',
        'openapi.json',
        'src/mocks/**',
      ],
    },
  },
});
