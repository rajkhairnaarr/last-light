import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  server: { fs: { strict: false }, watch: { ignored: ['**/.claude/**', '**/shots/**'] } },
  build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 1500 },
  test: { include: ['tests/unit/**/*.test.ts'], passWithNoTests: true },
});
