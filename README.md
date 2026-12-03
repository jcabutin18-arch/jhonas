# Jhonas — Creative Portfolio

A playful, image-led portfolio for a multimedia artist and creative designer. Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Replace the sample portfolio covers

The current SVG covers are original placeholder artwork, not reproductions of the real client projects. Replace them with your selected work before publishing.

1. Put image files in `public/images/<project-name>/`.
2. Put video files in `public/videos/<project-name>/`.
3. Edit `data/projects.ts` to update each project's title, description, roles, cover and media list.
4. Use paths relative to `public`, such as `/images/al-qaysar/cover.webp`.

Supported media formats include JPG/JPEG, PNG, WebP, GIF, SVG, MP4 and WebM. Use optimized WebP images and compressed MP4/WebM videos for performance.

## Local portfolio editor

Open the floating **EDIT PORTFOLIO** control. The editor can create and delete project drafts, edit project details, preview local image/video selections, reorder projects and reorder gallery items. Export downloads a replacement `projects.ts` data file with suggested media paths.

The editor is local-only by design. It has no database, CMS, backend or login, so the hosted website cannot publish media to GitHub. To publish changes, copy original media files from your computer to the exact paths listed in the export, replace `data/projects.ts` with the exported file, then commit and push the changes to GitHub.

## Deployment

Import this repository into Vercel or another Next.js-compatible host. The build command is `npm run build`. No environment variables or backend services are required.

## Before publishing

Replace all sample covers and project media with original work, verify project titles and descriptions, replace `your@email.com` with your actual contact email, add your social profile URLs, and test the website on desktop and mobile.
