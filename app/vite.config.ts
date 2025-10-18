import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/Figures/',
  plugins: [
    react(),
    VitePWA({ 
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico'],
      manifest: {
        "short_name": "Figures",
        "name": "Figures",
        "icons": [
          {
            "src": "favicon.ico",
            "sizes": "64x64 32x32 24x24 16x16",
            "type": "image/x-icon"
          },
          {
            "src": "logo_192.png",
            "sizes": "192x192",
            "type": "image/png"
          },
          {
            "src": "logo_512.png",
            "sizes": "512x512",
            "type": "image/png"
          },
          {
            "src": 'logo_512.png',
            "sizes": '512x512',
            "type": 'image/png',
            "purpose": 'any maskable',
          },
        ],
        "start_url": ".",
        "display": "standalone",
        "theme_color": "#ffffff",
        "background_color": "#ffffff"
      },
    }),
  ],
})
