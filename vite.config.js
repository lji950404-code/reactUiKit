import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: './',
  server: {
    port: 5173,
    strictPort: false,
    hmr: {
      overlay: false, // Electron에서 오버레이 비활성화
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom'],
  },
  worker: {
    format: 'es', // 워커 포맷 명시
  },
  build: {
    outDir: 'dist',
    commonjsOptions: {
      include: [/node_modules/],
    },
  },
})

