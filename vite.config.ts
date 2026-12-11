/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    // Parallel-session checkouts of this repo live here; without this their
    // copies of every test run too, and failures point at the wrong files.
    exclude: ['node_modules/**', '.claude/worktrees/**'],
  },
})
