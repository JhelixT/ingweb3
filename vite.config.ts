import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración base de Vite para el proyecto React + TypeScript.
export default defineConfig({
  plugins: [react()],
});