import { defineConfig } from 'vitest/config';

// Config própria (sem os plugins do vite.config.ts, que servem só ao site).
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
    // Cada teste começa com fetch, globais e relógio originais.
    unstubGlobals: true,
    restoreMocks: true,
  },
});
