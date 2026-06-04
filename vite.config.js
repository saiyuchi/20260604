import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // 如果是 Vue 就用 vue()

export default defineConfig({
  plugins: [react()],
  base: '/20260604/', // ⚠️ 請把這裡改為您的 Repository 名稱，前後都要有斜線
})
