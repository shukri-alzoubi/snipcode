import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss()
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
    env: {
        DEBUG_PRINT_LIMIT: '0'
    },
    silent: true,
  }
})
