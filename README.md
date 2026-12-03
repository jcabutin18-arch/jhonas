# Jhonas — Creative Portfolio

A playful, image-led portfolio for a multimedia artist and creative designer. Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add your work

1. Place images in `public/images/` and videos in `public/videos/`.
2. Organize media into folders by client or project.
3. Edit `data/projects.ts` to add, remove, reorder or update projects.
4. Use paths relative to `public`, for example `/images/project-name/cover.webp`.

Supported browser formats include JPG/JPEG, PNG, WebP, GIF, SVG, MP4 and WebM. Prefer optimized WebP/MP4 files for fast loading.

## Local Editor

Open the floating **EDIT PORTFOLIO** control to open the local media editor. It supports local previews, project drafts, ordering and export of a TypeScript project data file. It does not upload files to GitHub or publish files to the hosted website. Copy exported media into `public/images` or `public/videos`, replace `data/projects.ts`, then commit and push those files to GitHub.

## Deployment

Import this repository into Vercel or another Next.js-compatible host. Use the default build command `npm run build`. No database, CMS, backend or environment secrets are required.

## Before publishing

Replace the sample/placeholder media paths with your actual work, verify project titles and descriptions, add your contact links, and test video playback on mobile.
