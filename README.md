# Muhammad Fahim: portfolio

Personal site of Muhammad Fahim, Software Engineer. Built with React, TypeScript, Vite and Tailwind CSS, and
prerendered to static HTML.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run build` | Production build in `dist/`, with all pages prerendered |
| `npm run preview` | Serves the production build at http://localhost:4173 |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests for the role matcher and contact form (Node 22.18 or newer) |

## Where things are

| Path | Contents |
| --- | --- |
| `src/content.ts` | Every fact on the site: skills, projects, roles, education, certificates |
| `src/lib/tfidf.ts` | The TF-IDF ranking behind "Check a role against my CV" |
| `src/lib/contact.ts` | Form validation and EmailJS delivery |
| `src/components/`, `src/pages/` | Interface |
| `scripts/` | Shared page metadata, sitemap and prerendering |
| `documents/Muhammad_Fahim_CV.docx` | The CV in Word, for editing |
| `public/Muhammad_Fahim_Software_Engineer_CV.pdf` | The CV visitors download |

## Update the CV

1. Edit `documents/Muhammad_Fahim_CV.docx` and export it as a PDF from Word.
2. Save it over `public/Muhammad_Fahim_Software_Engineer_CV.pdf`, keeping that file name.
3. Make the same change in `src/content.ts`, and in `src/pages/ResumePage.tsx` for project bullets.

## Add project links

In `src/content.ts`, give a project a `repo` or `demo` URL and its button appears. Without one, the site says the code
isn't public.

## Contact form

The form works without setup by opening the visitor's email app with the message filled in. To receive messages
directly:

1. Create a free account at [emailjs.com](https://www.emailjs.com), connect your email as a service and add a template.
2. In the template, use `{{from_name}}`, `{{from_email}}`, `{{subject}}` and `{{message}}`, and set Reply To to
   `{{reply_to}}`.
3. Copy `.env.example` to `.env`, fill in the three `VITE_EMAILJS_` values and restart the dev server.
4. Add the same three values to your host's environment variables, then send yourself a test message.

## Deploy

On [Vercel](https://vercel.com), import the repository. Vite is detected and `vercel.json` handles clean URLs. On
another host, publish `dist/` and set `SITE_URL` before building so link previews and the sitemap get full addresses.
