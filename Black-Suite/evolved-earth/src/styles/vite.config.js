// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';  // ← Importa el plugin

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],  // ← Agrega aquí (en vite.plugins)
  },
});