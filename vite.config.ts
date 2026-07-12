import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // Cambia a este import

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Úsalo como plugin aquí
  ],
});