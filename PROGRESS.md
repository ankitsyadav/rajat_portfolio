# Portfolio redesign progress

## 11 Dec 2026

- Audited the existing React/Vite project, live portfolio, bundled résumé, and latest saved `Rajat_resume.pdf`. The latest résumé includes LeadFlow Pro, both degrees, and six certifications. The existing site used an older experience duration and included project timelines and outcome metrics outside the latest résumé.
- Synced the site’s work history, education, skills, and four main project descriptions with the latest résumé. Kept the existing Customer Churn Prediction repository under additional projects with a brief description. Kept the original demo and GitHub destinations.
- Rebuilt all sections with an editorial layout, responsive project photography, keyboard navigation, visible focus, and reduced-motion support. Retained résumé download, contact links, and the project disclosure.
- Converted project screenshots to responsive WebP, replaced the animation runtime and canvas with CSS, and added a sitemap and crawler metadata. Gzipped JavaScript fell from 114.47 KB to 65.41 KB and gzipped CSS from 6.32 KB to 2.72 KB.
- Passed ESLint, three interaction tests, the production build, a smoke test of the compiled React bundle, and `git diff --check`.
- Prepared the static Vite configuration for Vercel. Production publishing is pending.
- The latest saved PDF text was readable, but the PDF transfer failed, so the existing download still serves the older bundled file. Local preview was blocked by the sandbox’s listening permissions, and direct external requests failed DNS resolution. The redesigned layout and individual external destinations still need browser verification.

## Production deployment follow-up

- Checked the linked Vercel project against `rajat-portfolio-two.vercel.app`. The connected Vercel account returned no matching domain, deployment, or alias. The linked project lists `rajatportfolio.vercel` as its verified domain.
- Vercel CLI inspection and the verified Library PDF download both failed DNS resolution from the workspace. The build remains available locally and the bundled PDF is unchanged.
