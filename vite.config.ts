import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import tailwindcss from "@tailwindcss/vite";
//import fs from 'fs'
//import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
      registerType: "prompt",
      includeAssets: ["favicon.ico", "apple-touch-icon-180x180.png"],
      manifest: {
        name: "JSBudget App",
        short_name: "Jaime",
        description:
          "A personal budgeting app built with React, Dexie.js, and Tailwind CSS.",
        theme_color: "#ffffff",
        icons: [
          {
            src: "pwa-64x64.png",
            sizes: "64x64",
            type: "image/png",
          },
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
  base: "/jaime/", //needed for github pages
  server: {
    port: 3001,
    host: "0.0.0.0",
    /*** 
    https: {
      key: fs.readFileSync(path.join(__dirname, 'certs/192.168.1.11-key.pem')),
      cert: fs.readFileSync(path.join(__dirname, 'certs/192.168.1.11.pem')),
    },
    */
    watch: {
      ignored: ["**/data/data.json"],
    },
  },
});
