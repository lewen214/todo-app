import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 部署到 GitHub Pages 时，base 设为仓库名
// 本地开发或部署到根路径时，设为 '/'
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/todo-app/' : '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-router')) {
            return 'react-vendor';
          }
        },
      },
    },
  },
})
