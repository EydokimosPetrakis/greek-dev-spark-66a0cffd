import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/greek-dev-spark-66a0cffd/', // <-- Add this line
})