# Jhonas — Creative Portfolio

A playful, image-led portfolio for a multimedia artist and creative designer. Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Private editing preview on your Mac

Install dependencies once:

```bash
npm install
```

Start the editor preview:

```bash
npm run edit
```

Open http://127.0.0.1:3000.

This preview binds only to your Mac's loopback address. It is not exposed as a public website or to other devices on your network. All Edit buttons are available only in local development.

## Public production website

Production builds always hide the Edit Portfolio, Edit About, Edit Experience, Edit Skills and Edit Personal Info controls. There is no public environment variable that can switch them back on.

Build and test the exact production appearance locally:

```bash
npm run build
npm start
```

Open http://localhost:3000. This production preview has the edit controls hidden, just like the published site.

## Export your final website content

Before publishing a customized portfolio:

1. Run the private editor locally with `npm run edit`.
2. Save edits in the About, Experience, Skills, Personal Info and Project editors.
3. Open **Edit Portfolio** and click **Export Final Website Pack**.
4. The browser downloads a ZIP containing saved portfolio drafts plus original media files uploaded through the editor.
5. Upload that ZIP to the ChatGPT conversation building this portfolio so the content and media can be transferred into the GitHub source before deployment.

The ZIP does not publish the site automatically. Review the archive contents and commit the transferred source/media to GitHub; Vercel then deploys the committed production version.

## Important: browser edits are local drafts

The visual editors currently save changes in your browser's local storage / IndexedDB. Those drafts are not automatically sent to GitHub or included in a Vercel deployment. Before publishing customized content, transfer the saved text and project data into the repository source, and add original media files to the public folders.

## Add your work

1. Put images in `public/images/<project-name>/`.
2. Put videos in `public/videos/<project-name>/`.
3. Edit `data/projects.ts` to update each project's title, description, roles, cover and media list.
4. Use paths relative to `public`, such as `/images/al-qaysar/cover.webp`.

Supported media formats include JPG/JPEG, PNG, WebP, GIF, SVG, MP4 and WebM. Use optimized WebP images and compressed MP4/WebM videos for performance.

## Deploy

Import this repository into Vercel or another Next.js-compatible host. The production build uses `npm run build`. No environment variables or backend services are required.

## Before publishing

Replace sample covers and project media with original work, confirm project titles and descriptions, set your real contact links, transfer important browser-saved drafts into the repository, and test the production build on desktop, tablet and mobile.
