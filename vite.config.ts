/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Alamat aplikasi di GitHub Pages:
// https://saskiaa073-creator.github.io/Pasar-nalar-aritmetika-sosial/
// Huruf besar-kecil harus sama persis dengan nama repositori.
const BASE_GITHUB_PAGES = '/Pasar-nalar-aritmetika-sosial/'

// Pengaturan Vite (alat build) dan Vitest (alat tes).
// `base` hanya dipakai saat `npm run build`; `npm run dev` dan tes tetap di "/".
export default defineConfig(({ command }) => ({
  base: command === 'build' ? BASE_GITHUB_PAGES : '/',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
  },
}))
