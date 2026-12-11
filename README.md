# Wilfred Isaac Verzosa | Developer Portfolio

A single-page portfolio for the Skill Showcase Challenge. It presents my web and mobile projects, experience, certificates, and technical skills. The site includes project previews, an interactive Developer ID, a downloadable CV, and a contact form.

- [Live website](https://isaac-portfolio-tau.vercel.app/)
- [GitHub repository](https://github.com/isaacverzosa369-commits/isaac-portfolio)

## Technologies

- React and TypeScript for the application
- Vite for development and production builds
- Tailwind CSS and custom CSS for styling
- Motion and Lenis for animation and scrolling
- React Hook Form and Zod for contact form validation
- EmailJS for optional contact form delivery

## Local setup

Use Node.js 22.13 or later and npm. Clone the repository or extract the source ZIP, then open a terminal in the project folder.

```sh
npm ci
npm run dev
```

Open the localhost address printed by Vite. In PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

The production build goes to `dist/`. The preview command serves that build locally.

## Contact form

To enable email delivery, copy `.env.example` to `.env.local` and set the EmailJS service ID, template ID, and public key. Configure the template with `name`, `email`, `subject`, and `message`, a fixed recipient, and the visitor's email as Reply-To. Allow the deployed origin in EmailJS and rebuild after changing the variables.

## Deployment

The site is hosted on Vercel. For a new deployment, import the repository and use the Vite preset. The build command is `npm run build` and the output directory is `dist`.

## Editing content

| Content | Location |
| --- | --- |
| Bio, experience, contact links, portrait paths, and CV | `src/data/portfolio.ts` |
| Projects and screenshots | `src/data/projects.ts` and `public/images/projects/` |
| Skills and marquee | `src/data/skills.ts` |
| Design and textures | `src/index.css` and `public/images/textures/` |

Asset paths in the data files are relative to `public/`. To rebuild the icon sprite after editing the icon list, run `node scripts/generate-icon-sprite.mjs`.
