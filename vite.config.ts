import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import sharpPlugin from 'vite-plugin-sharp';

export default defineConfig({
  plugins: [
    react(),
    sharpPlugin({
      // Convert and compress all PNG/JPG assets at build time
      rule: {
        include: /\.(png|jpe?g)$/i,
        convert: { format: 'webp', options: { quality: 82 } },
      },
    }),
  ],
  build: {
    // Inline assets smaller than 4 KB
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React — always needed immediately
          'vendor-react': ['react', 'react-dom'],
          // Framer Motion — heavy animation library, used across all sections
          'vendor-framer': ['framer-motion'],
          // Three.js ecosystem — only needed for 3D scenes, load after paint
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
