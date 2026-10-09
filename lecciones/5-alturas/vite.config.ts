import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// La tienda de entradas como aplicación: es lo que recorre la prueba de extremo a extremo.
export default defineConfig({
  root: 'lecciones/5-alturas/tienda',
  plugins: [react()],
  optimizeDeps: { include: ['react', 'react-dom/client', 'react/jsx-dev-runtime'] },
})
