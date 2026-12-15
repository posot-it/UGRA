import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 로 두면 Vercel 최상위 주소에서도, 하위 폴더에서도 경로가 깨지지 않아요.
export default defineConfig({
  plugins: [react()],
  base: './',
})
