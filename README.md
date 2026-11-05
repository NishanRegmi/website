# Nishan Regmi — Portfolio

A research-focused personal website for **Nishan Regmi**, a Data Science graduate with a background in Physics, working across artificial intelligence, machine learning, computer vision, and scientific research.

The site presents the journey from **Physics → Data Science → Artificial Intelligence → Research**, and includes research interests, a thesis case study, projects, publications, education, experience, certifications, writing, a gallery, and a contact form.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Cache Components)
- React 19 and TypeScript
- Tailwind CSS v4
- Framer Motion
- `next-themes` for dark/light mode
- `react-markdown` + `remark-gfm` for essays
- `pdf-lib` for the generated CV

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript, no emit
npm run build       # production build
npm run start       # serve the production build
```

## Editing content

All content lives in `src/data/`. You should not need to touch components for routine updates.

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, email, location, domain, CV path, availability, social links, navigation, hero journey |
| `src/data/research.ts` | Research interests, thesis title/abstract, methods, models, evaluation metrics |
| `src/data/projects.ts` | Project cards, categories, technologies, case-study copy, GitHub links |
| `src/data/blog.ts` | Essay metadata, categories, tags, reading time, Markdown body |
| `src/data/publications.ts` | Thesis entry and publication placeholders/citation |
| `src/data/education.ts` | Degrees, institutions, years, highlights |
| `src/data/skills.ts` | Skill groups and tools |
| `src/data/experience.ts` | Roles, organisations, dates, responsibilities |
| `src/data/certifications.ts` | Credentials and issuing organisations |
| `src/data/gallery.ts` | Gallery image paths, categories, captions, aspect ratios |

After editing, run `npm run typecheck` — the data files are typed, so missing fields and invalid categories are caught.

### Replacing the imagery

The gallery, hero, and research visuals currently use stock photography in `public/gallery/` as placeholders. Replace those files with your own images (or update the paths in `src/data/gallery.ts` and `src/data/research.ts`).

Use landscape images roughly `1600×1067` or larger, keep the aspect ratios in `gallery.ts`, and compress them before committing. Update each `alt` string so it describes the new image.

### Regenerating the CV

The downloadable CV is generated from `scripts/generate-cv.mjs`:

```bash
npm run cv
```

This writes `public/nishan-regmi-cv.pdf`. Edit the script, regenerate, and verify the PDF before publishing.

### Contact form

By default the form validates in the browser and then opens a prefilled email to the address in `site.ts`. That means the site works without a backend.

To receive submissions through a form service, set a public endpoint (Formspree, Web3Forms, or similar) in `.env.local`:

```bash
NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/your-id
```

If the endpoint is configured, the form posts as `multipart/form-data` and shows inline success/error states. If not, the mailto fallback stays in place.

## Site structure

```text
src/
  app/
    page.tsx                      Home (all sections)
    blog/page.tsx                 Essay index + search/filters
    blog/[slug]/page.tsx          Essay detail
    projects/[slug]/page.tsx      Project case study
    research/galaxy-classification/page.tsx
    sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx
  components/
    home/                         Homepage sections
    layout/                       Navbar, footer, page hero
    blog/, projects/, publications/, ui/, theme/
  data/                           Editable content
  lib/                            Utilities and button variants
public/
  gallery/                        Replaceable photography
  nishan-regmi-cv.pdf             Generated CV
scripts/
  generate-cv.mjs                 CV generator
  qa.mjs                          Screenshot QA
  functional.mjs                  Interaction QA
```

## QA scripts

The QA scripts use `playwright-core` with an installed Chrome build. They expect the dev server at `http://localhost:3000`.

```bash
npm run dev
npm run qa               # screenshots to .qa/
npm run qa:functional    # theme, filters, lightbox, form validation, menu, anchors
```

If Chrome is installed somewhere else, set `CHROME_PATH` before running:

```bash
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run qa
```

The generated `.qa/` folder is disposable.

## Deployment

The site is designed for [Vercel](https://vercel.com/), but any Node.js host that supports Next.js works.

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Add `NEXT_PUBLIC_CONTACT_ENDPOINT` if you want server-side form delivery.
4. Point `nishanregmi.com.np` at the deployment and update `site.url` if the domain changes.

Before deploying, run:

```bash
npm run lint
npm run typecheck
npm run build
```

## Notes

- Theme preference is stored by `next-themes`; the first paint respects the system setting.
- Motion is reduced automatically for visitors with `prefers-reduced-motion`.
- Metadata, JSON-LD, sitemap, robots, and a dynamic Open Graph image are included.
- The site is content-first: there is no database or CMS.
