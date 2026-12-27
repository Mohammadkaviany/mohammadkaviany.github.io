import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY;
const [owner, repo] = repository?.split('/') ?? [];
const defaultSite = owner ? `https://${owner}.github.io` : 'https://mohammadkaviany.github.io';
const defaultBase = repo && !repo.endsWith('.github.io') ? `/${repo}` : '/';

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || defaultSite,
  base: process.env.BASE_PATH || defaultBase,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
