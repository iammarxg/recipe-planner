import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A unique ID for every build. The app compares it with dist/version.json
// to notice when a new version has been deployed (see src/hooks/useUpdateCheck.js).
const BUILD_ID = String(Date.now())

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'write-version-file',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: BUILD_ID }) })
      },
    },
  ],
  define: {
    __BUILD_ID__: JSON.stringify(BUILD_ID),
  },
  // './' makes all asset paths relative, so the built app works on any domain or sub-folder
  base: './',
})
