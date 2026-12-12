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
npm run eval:profile
npm run build
npm run preview
```

Content and project URLs live in `src/data/portfolio.js`. The resume download uses `public/Rajat_resume.pdf`. Project previews use responsive WebP files in `public/projects/`.

## Vercel

Vercel builds the Vite frontend and serves the optional assistant endpoint at `/api/ask`. The assistant can look up public profile information locally. On Vercel, configure the server-side `OPENROUTER_API_KEY` to enable generated answers and follow-up context. The default model is `openrouter/free`. `OPENROUTER_MODEL` can override it with a model that supports JSON mode. Set a spending limit on the OpenRouter key before enabling the public endpoint. Keep credentials out of browser-exposed `VITE_` variables.

Edit `src/data/portfolio.js` and `src/data/profileKnowledge.js` when the public resume or portfolio changes. The assistant uses source entries derived from those public facts.

Create a preview on the linked Vercel project using `vercel deploy`. Check the homepage, section links, resume download, and project links on the preview before promoting it to production.

The local evaluation command checks expected facts, cited sources, follow-ups, and unanswered questions and reports lookup time. OpenRouter latency and generated-answer quality require separate evaluation. The endpoint sends only the retrieved excerpts to a configured model and only accepts citations from those sources.

Vite serves the same assistant endpoint during local development. For generated replies locally, put `OPENROUTER_API_KEY` in the ignored `.env.local` file and restart Vite. Set the same variable in Vercel for deployment.

`Message Rajat` uses the configured EmailJS service, template, and public key (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`). Keep the template recipient fixed to the portfolio owner, use `{{reply_to}}` for replies, and include `{{message}}` in the body. Set these variables on Vercel before building to enable direct delivery there. With no EmailJS configuration, the form submits through FormSubmit. Its first submission triggers a one-time activation email to the portfolio inbox. Confirm that email to receive submissions. The separate Email link opens the visitor’s email app.
