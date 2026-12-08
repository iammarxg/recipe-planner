import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // './' makes all asset paths relative, so the built app works
  // on GitHub Pages under https://<username>.github.io/<repo-name>/
  base: './',
})
