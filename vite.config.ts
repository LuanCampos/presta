import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  server: {
    port: 8080,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // @ts-expect-error — Vitest extends Vite config; types differ between vite and vitest
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    passWithNoTests: true,
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.ts', 'src/lib/**/*.tsx', 'src/hooks/**/*.ts', 'src/components/**/*.tsx', 'src/contexts/**/*.tsx', 'src/pages/**/*.tsx'],
      exclude: ['src/main.tsx', 'src/App.tsx', 'src/lib/supabase.ts', 'src/**/*.test.ts', 'src/**/*.test.tsx', 'src/test/**', 'src/vite-env.d.ts'],
    },
  },
})
