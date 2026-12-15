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
- **Logo files**: `public/brand/` (`vda-mark.svg`, `vda-logo-horizontal.svg`, `vda-logo-horizontal.png`, `vda-mark-512.png` used by the JSON-LD logo).
- **Favicon**: `src/app/icon.svg`. You can also add `src/app/apple-icon.png` (180×180).
- **Social image**: `public/og.png` (1200×630).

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
   - `"prototype-photo"` → **Prototype photograph**: "Development hardware. Not representative of a production unit."

## Content rules

The site must not publish invented specifications, performance, certifications, test results, customers, partners or pricing, and must not claim IP ownership. Both engines are in prototype development. This company is independent and the site must not reference any other company with a similar name.

## Deploying to Vercel

Import the GitHub repo as a new Vercel project (framework: Next.js, default settings), add the environment variables above, and deploy.
