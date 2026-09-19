import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// KaTeX + markdown make the main chunk ~750 kB (230 kB gzipped); fine for this app.
export default defineConfig({ plugins: [react()], build: { chunkSizeWarningLimit: 1000 } })
