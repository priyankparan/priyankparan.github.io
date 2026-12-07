import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const githubRepoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserSiteRepo =
  !githubRepoName || githubRepoName.endsWith('.github.io');

export default defineConfig({
  // Automatically uses '/' for <user>.github.io (or local dev) and '/<repo>/' for project repos on GitHub Pages.
  base:
    process.env.GITHUB_ACTIONS === 'true' && !isUserSiteRepo
      ? `/${githubRepoName}/`
      : '/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
