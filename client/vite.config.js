import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// silenceDeprecations: ['import', 'if-function', 'global-builtin', 'color-functions', 'slash-div'] is used to silence the deprecation warning for the import statement in the scss file (some package like bootstrap still use the old syntax like @import 'bootstrap'; instead of @use 'bootstrap';, this is deprecated for next dart sass 3.0.0)
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: [
          'import',
          'if-function',
          'global-builtin',
          'color-functions',
          'slash-div',
        ],
      },
    },
  },
})
