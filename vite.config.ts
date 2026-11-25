import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import tailwindcss from '@tailwindcss/vite'
//import fs from 'fs'
//import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',
    }),
  ],
  server: {
    port: 3001,
    host: '0.0.0.0',
    /*** 
    https: {
      key: fs.readFileSync(path.join(__dirname, 'certs/192.168.1.11-key.pem')),
      cert: fs.readFileSync(path.join(__dirname, 'certs/192.168.1.11.pem')),
    },
    */
    watch: {
      ignored: ['**/data/data.json'],
    },
  },
})
