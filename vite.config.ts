import './scripts/env.mjs'

import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact, { reactCompilerPreset } from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'
import { intlayer } from 'vite-intlayer'

// VS Code terminals on Windows spell the drive "d:", Vite's module ids say "D:".
// The router and Intlayer plugins compare the two as text, and without a match
// routes are not split and dictionaries go missing. One spelling settles it.
process.chdir(process.cwd().replace(/^[a-z]:/, (drive) => drive.toUpperCase()))

const config = defineConfig({
  root: process.cwd(),
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    nitro({
      rollupConfig: { external: [/^@sentry\//] },
      compressPublicAssets: true,
      routeRules: {
        '/photos/**': {
          headers: { 'cache-control': 'public, max-age=31536000, immutable' },
        },
        '/fonts/**': {
          headers: { 'cache-control': 'public, max-age=31536000, immutable' },
        },
      },
    }),
    tailwindcss(),
    intlayer(),
    tanstackStart({
      router: { routeFileIgnorePattern: '\\.content\\.(ts|tsx)$' },
    }),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
})

export default config
