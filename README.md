# Wilfred Isaac Verzosa — Developer Portfolio

A single-page React, TypeScript, and Vite portfolio with Tailwind CSS, Motion, Lenis, Lucide, and React Icons. The design uses a typographic masthead, grid paper, taped project previews, and a torn-paper portrait transition.

## Local setup

Use Node.js 22.13 or newer and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

In PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

## Editing the content

| Content | Location |
| --- | --- |
| Biography, education, internship, contact links, portrait paths, CV, signature | `src/data/portfolio.ts` |
| Project descriptions, features, preview paths, GitHub and demo links | `src/data/projects.ts` |
| Skill groups and skills marquee | `src/data/skills.ts` |
| Paper textures, grid, type, and layout | `public/images/textures/` and `src/index.css` |

Keep image paths relative to `public/` in the data files. Prefer WebP or AVIF for photos and screenshots. Set `placeholder: false` and update the image description when replacing a placeholder.

The technology and social icons are served from a local SVG sprite. After changing the icon list in `scripts/generate-icon-sprite.mjs`, regenerate it with `node scripts/generate-icon-sprite.mjs`.

- **Portraits** live in `public/images/portraits/`. The masthead uses `wilfred-illustration.webp`, an ink illustration based on the supplied photo. The biography uses `wilfred-portrait.webp`, which is a three-quarter crop. Replace the biography portrait with a full-body photo when available.
- **Torn-paper portrait** shares the supplied photo and uses its configured SVG crop and outline. To use a transparent replacement, set `cutout.path` to the new image, remove `cutout.crop`, and update its alt text.
- **Project screenshots** have one labeled local placeholder per entry under `public/images/projects/`. Add the genuine images and update each entry. Set `github` and `demo` only where real URLs are available.
- **CV** currently downloads `public/resume/cv-placeholder.pdf`. Add your CV under `public/resume/`, update `cv.path`, and clear its placeholder flag.
- **Signature** currently uses your name in a handwritten typeface. Put an optional signature image under `public/images/portraits/` and set `signatureImage` to its path.
- **Contact links** display “Not added” while their `href` values are empty. Use a `mailto:` link for Email and full URLs for the social profiles.

## Contact form

The form validates input locally. Email delivery starts unconfigured. Copy `.env.example` to `.env.local` and fill in the EmailJS service ID, template ID, and **public** key to enable delivery. Configure the EmailJS template with `name`, `email`, `subject`, and `message` variables, a fixed recipient, and the visitor email as Reply-To. In EmailJS, allow the deployed site’s origin. Restart Vite or rebuild after changing the variables. Verify delivery with a test message from the deployed site.

## Deployment

Run `npm ci` and `npm run build`. Upload `dist/` to any static web host, or configure its build command as `npm run build` and publish directory as `dist`. For hosting in a subdirectory, build with `npm run build -- --base=/your-path/`. The navigation uses section anchors, so the site requires no server-side routing.

## Verification

`npm run typecheck`, `npm run lint`, and `npm run build` cover the source and production build. Browser checks cover the layout at desktop, tablet, and phone widths, section navigation, keyboard project dialogs, contact validation and the unconfigured email state, marquee playback, and the CV download.
