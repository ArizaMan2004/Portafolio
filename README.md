# Jesús Ariza — Portfolio

A one-page portfolio built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Customize

Edit `src/data/portfolio.ts` to change all portfolio copy, project details, stack, email, social links, metadata and image paths. The included projects and email are examples; replace them before publishing. Empty social links are intentionally not displayed.

Place real project screenshots in `public/images/` and set each project's `image` value to its local path, for example `/images/atlas.webp`. Empty image paths show the built-in visual fallback.

To add a résumé, place your real PDF at `public/resume.pdf` and set `resumeUrl` to `/resume.pdf` in the portfolio data. No sample PDF is included to avoid publishing a misleading document.

## Run and deploy

Install dependencies with `pnpm install`, then run `pnpm dev`. Deploy by importing the project into Vercel; the default Next.js settings are sufficient. Update metadata, example contact details and project content before sharing.
