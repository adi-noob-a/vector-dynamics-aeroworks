# Vector Dynamics Aeroworks — website

Marketing and enquiry website for **Vector Dynamics Aeroworks Private Limited** (India).
Next.js (App Router, TypeScript) · Tailwind CSS v4 · Framer Motion · Zod · Resend.

## Run

```bash
npm install
cp .env.example .env.local   # add RESEND_API_KEY to enable the enquiry form
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint
```

## Routes

`/`, `/engines`, `/engines/as-100`, `/engines/as-20`, `/ecu`, `/engineering`, `/about`, `/contact`, `/privacy`, `/legal`, `/api/contact` (POST), `/sitemap.xml`, `/robots.txt`, custom 404.

Product CTAs link to `/contact?product=<key>` (`as-100`, `as-20`, `ecu`, `ecu-engine-specific`, `ecu-configurable`, `ecu-custom`, `engineering`) to preselect the enquiry type and product.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for email delivery | Resend API key. If missing, `/api/contact` returns **HTTP 503** "Enquiry service not yet configured" and the form shows the email fallback. It never fakes success. |
| `CONTACT_TO_EMAIL` | No | Recipient. Default `jhaadityakumar367@gmail.com`. |
| `CONTACT_FROM_EMAIL` | No | Sender. Default `onboarding@resend.dev`, which only delivers to the Resend account owner's own address. Verify a domain in Resend for production. |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL for metadata, sitemap and JSON-LD. Falls back to the Vercel production URL. |

## Contact form protection

Zod server-side validation, a hidden honeypot field, a minimum time-to-submit check (3 s), an Origin check and a best-effort in-memory per-IP rate limit (5 per 10 min per server instance). For a stronger rate limit, use a shared store such as Upstash Redis.

## Brand assets — how to swap

Everything brand-related is in one place each:

- **Colours and fonts**: `src/app/globals.css` (`@theme` tokens such as `--color-midnight` and `--color-electric`) and `src/app/layout.tsx` (next/font).
- **Logo in the UI**: `src/components/logo.tsx` (`LogoMark` and `Logo`). Replace the SVG paths, or render `/brand/<file>.svg` with `next/image`.
- **Logo**: the primary lockup is the **stacked** logo (`public/brand/logo-stacked.svg`), used in the header, footer, About, 404 and OG image. Horizontal and mark variants (including one-colour and on-light versions) are also in `public/brand/`. The mark alone is used for favicons and icons.
- **Favicon**: `src/app/icon.svg`. You can also add `src/app/apple-icon.png` (180×180).
- **Social image**: `public/og-image.png` (1200×630, stacked lockup).
- **Icons**: `src/app/icon.svg`, `src/app/apple-icon.png`, `public/brand/favicon-32.png`, icon-192/512.png, icon-maskable-512.png, and the manifest at `src/app/manifest.ts`.
- **Site imagery**: `public/images/`, referenced from the registries in `src/lib/products.ts` (`engines[].media`, `siteImages`).

## Product imagery (CAD renders and prototype photos)

No real product imagery exists yet. Each engine shows a generic line-art schematic labelled **"Illustrative concept — not a photograph or CAD render of the actual product"**.

To add real imagery:

1. Put the file in `public/products/as-100/` or `public/products/as-20/`, e.g. `public/products/as-100/cad-render-01.webp` (1920×1080 recommended).
2. In `src/lib/products.ts`, set the engine's `media`:
   ```ts
   media: { src: "/products/as-100/cad-render-01.webp", alt: "CAD render of the AS-100 mini jet engine", kind: "cad-render", width: 1920, height: 1080 }
   ```
3. `kind` sets the caption automatically:
   - `"cad-render"` → **CAD render**: "Digital design model. Not a photograph of physical hardware."
   - `"prototype-photo"` → **Photograph of prototype**: "Development hardware. Not representative of a production unit."

## Content rules

The site must not publish invented specifications, performance, certifications, test results, customers, partners or pricing, and must not claim IP ownership. Both engines are in prototype development. This company is independent and the site must not reference any other company with a similar name.

## Deploying to Vercel

Import the GitHub repo as a new Vercel project (framework: Next.js, default settings), add the environment variables above, and deploy.

## Branching and release workflow

| Branch | Purpose | Deploys to |
| --- | --- | --- |
| `main` | Production. Always releasable. | Vercel Production → <https://vdaeroworks.com> (auto-deploy on every push/merge) |
| `dev` | Integration / staging branch for ongoing work. | Vercel Preview URL |
| `feat/*`, `fix/*`, `chore/*` | Short-lived work branches, created off `dev`. | Vercel Preview URL per branch/PR |

Workflow:

1. Branch off `dev`: `git checkout dev && git pull && git checkout -b feat/<short-name>` (or `fix/<short-name>`).
2. Commit with clear, conventional messages (`feat:`, `fix:`, `chore:`, `docs:`, `ci:`), push, and open a pull request **into `dev`**.
3. The PR gets a Vercel Preview deployment URL and must pass the **CI** checks (`.github/workflows/ci.yml`: Next.js type generation, `tsc --noEmit`, `npm run lint`, brand/compliance guard, `npm run build`).
4. After review, merge the PR into `dev`.
5. When `dev` is ready for release, open a pull request **from `dev` into `main`**. Once CI passes and it is merged, Vercel automatically deploys `main` to <https://vdaeroworks.com>.
6. After each production deploy, smoke-check the routes, `sitemap.xml`, `robots.txt`, canonical URLs and the contact API on <https://vdaeroworks.com>. To roll back, promote the previous production deployment in Vercel and revert the offending commit on `main` via a PR.

Do not push directly to `main`; changes reach production only through a reviewed PR from `dev`.

### CI

GitHub Actions runs on pushes to `main` and `dev` and on pull requests targeting `main` or `dev`. The job fails if TypeScript, lint, the production build, or the brand/compliance guard (no reference to another company with a similar name in `src/` or `public/`) fails.
