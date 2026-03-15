import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import pxtorem from 'postcss-pxtorem'
import colorReplace from 'postcss-color-replace' // New Import

export default defineConfig({
  plugins: [vue()],
  base:'/gignet/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  css: {
    postcss: {
      plugins: [
        // Scales font-size for all developers
        pxtorem({
          rootValue: 16,
          propList: ['font-size'],
        }),
        // Swaps hardcoded colors for your common.css variables
        colorReplace({
          '#ffffff': 'var(--gip-bg)',
          'white': 'var(--gip-bg)',
          '#0f172a': 'var(--gip-text)',
          '#000000': 'var(--gip-text)',
          'black': 'var(--gip-text)',
          '#e2e8f0': 'var(--gip-border)'
        })
      ]
    }
  }
})