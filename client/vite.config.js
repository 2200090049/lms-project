import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repositoryName = globalThis.process?.env?.GITHUB_REPOSITORY?.split('/')[1]
const isGithubActions = globalThis.process?.env?.GITHUB_ACTIONS === 'true'

// https://vite.dev/config/
export default defineConfig({
  base: isGithubActions && repositoryName ? `/${repositoryName}/` : '/',
  plugins: [react()],
})
