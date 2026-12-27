# Mohammad Kaviany

A Persian first, static portfolio built with Astro and TypeScript. The homepage, project case studies and editorial notes are generated at build time. No backend is required.

## Local development

Use Node.js 22.19 or newer (Node 22 LTS is recommended).

```sh
npm ci
npm run dev
npm run build
npm run check:links
npm run preview
```

The production output is in `dist/`. The build also copies the custom `404.html` to `404/index.html`, so both GitHub Pages error handling and the explicit `/404/` route work.

## Deployment

In the repository’s **Settings → Pages**, select **GitHub Actions** as the source. Push to `main` or run **Deploy portfolio to GitHub Pages** from Actions. The workflow builds and uploads `dist/` and deploys it to Pages. Deployment must be confirmed in the Actions run; a local build does not publish the site.

The workflow uses the Pages configuration to set the site origin and base path. For a local build at a repository subpath, use:

```sh
SITE_URL=https://example.com BASE_PATH=/portfolio npm run build
```

For a custom domain, set `SITE_URL` to its origin and `BASE_PATH=/`. Configure the domain in GitHub Pages. Without overrides, the config uses `GITHUB_REPOSITORY` when available and otherwise defaults to `https://mohammadkaviany.github.io/`. Use the same environment variables with `npm run dev` to preview a subpath. All internal links and local content images use the base path helper.

## Edit the site

- **Profile and contact:** edit `src/data/profile.ts`. Email and social URLs are intentionally empty until verified public details are supplied. An email link appears when `email` is set; it opens the visitor’s mail client.
- **Expertise and journey:** edit `src/data/expertise.ts` and `src/data/journey.ts`.
- **Projects:** add a Markdown file in `src/content/projects/`. Its filename becomes the URL slug. Copy an existing file for the required frontmatter: title, category, summary, type, technologies, role, problem, challenge, solution, approach, value, flow, order and visual. Supported types are `professional`, `personal`, `collaborative`, `experimental` and `unspecified`. Visuals are `layers`, `analytics`, `document`, `web`, `flow`, `monitor` and `vision`. Optional `website`, `image` and `imageAlt` fields can be added. Put local images in `public/` and set `image: /images/name.webp`. Markdown body content appears after the case study sections.
- **Notes:** add Markdown files in `src/content/insights/` with title, subtitle, date, minutes, category and draft. Set `draft: false` only when ready to publish. Optional `cover` accepts a local path or URL. Headings at level two populate the table of contents. The included notes are labeled example drafts and excluded from the sitemap; they remain accessible by URL for preview.
- **Design:** theme tokens and responsive styles live in `src/styles/global.css`. Components and layouts live in `src/components/` and `src/layouts/`.

Collection schemas in `src/content.config.ts` validate content during the build. Review project roles, descriptions and public images before publishing. The diagrams are illustrative, not screenshots of actual applications. No metrics, clients or dates of employment are asserted.

## Features

The site includes persistent light and dark themes, responsive navigation, section indicators, project filtering, note search, reduced motion support, canonical and social metadata, structured data, a sitemap and robots.txt. Basic content and navigation work without JavaScript. The Persian font is bundled locally.
