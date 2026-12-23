import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * Normalize a base path to Vite's expected `/.../` form.
 * Examples: "" -> "/", "/personal-homepage" -> "/personal-homepage/".
 */
function normalizeBase(value: string | undefined): string {
  const trimmed = (value ?? '').trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')

  return {
    // Set VITE_BASE_PATH in CI (e.g. `/personal-homepage/`) or locally when
    // building for a GitHub Pages project site. Defaults to `/`.
    base: normalizeBase(env.VITE_BASE_PATH),
    plugins: [vue()],
  }
})
