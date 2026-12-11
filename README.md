# Rajat Yadav’s portfolio

A single-page React and Vite portfolio with project case studies, work history, technical skills, certifications, and contact information.

## Local development

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run lint
npm test
npm run build
npm run preview
```

Content and project URLs live in `src/data/portfolio.js`. The résumé download uses `public/Rajat_resume.pdf`. Project previews use responsive WebP files in `public/projects/`.

## Vercel

The existing project is configured as a static Vite deployment. Vercel runs `npm run build` and publishes `dist/`. The portfolio requires no server or environment variables.

Create a preview on the linked Vercel project using `vercel deploy`. Check the homepage, section links, résumé download, and project links on the preview before promoting it to production.
