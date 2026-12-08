# NRCS Solar System — Website

Marketing website for **NRCS Solar System**, a solar, electrical and
electronics business based in Bara Bazar, Khyber Pakhtunkhwa, serving
customers across Pakistan.

The site presents the business's solar services (residential, commercial and
industrial systems; on-grid, off-grid and hybrid), core components (panels,
inverters, batteries), installation/maintenance/repair support, and electrical
and electronics products. Enquiries from the contact form and the sizing
estimator are emailed to the business inbox through FormSubmit
(formsubmit.co) — there is no backend or database.

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (CSS-first theme tokens in `app/globals.css`)
- **GSAP** + ScrollTrigger (via `@gsap/react`) for hero, scroll-reveal and
  counter animations, with `prefers-reduced-motion` support
- **React Hook Form** + **Yup** for the validated contact form
- **Radix UI** primitives (Accordion, Slot) with **cva** button variants
- **Lucide** icons, **react-hot-toast** feedback

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, services, system types, process, recent work, gallery, FAQ |
| `/about` | Business story, values, process |
| `/services` | Detailed service sections + structure-to-switch-on showcase |
| `/solar-systems` | On-grid / off-grid / hybrid comparison, segments, components, sizing estimator |
| `/products` | Quote-only product catalog with category filters and search |
| `/products/[slug]` | Product detail: gallery, features, typical specs, quote panel, related products |
| `/faq` | Frequently asked questions |
| `/contact` | Contact cards + email enquiry form (FormSubmit); `?product=<slug>` prefills a product quote message |

## Project structure

The repository follows the conventions in `Next_Rules.md`, adapted to the
existing root layout (no `src/` folder — `app/`, `components/`, `lib/`,
`types/` and `hooks/` live at the repo root, imported via `@/*`):

- `app/` — routes only (thin server pages with metadata), plus `providers.tsx`
- `components/ui/` — reusable UI primitives (Button)
- `components/layout/` — Header, Footer, floating contact button
- `components/shared/` — cross-page building blocks (Reveal, SectionHeading,
  PageHero, CtaBand, ServiceCard, Logo)
- `components/home|about|services|solar-systems|faq|contact/` — feature sections
- `lib/config.ts` — business details (name, phones, email, address,
  social links)
- `lib/formsubmit.ts` — sends form enquiries to the business inbox via
  FormSubmit's AJAX endpoint
- `lib/constants.ts` — page content (services, system types, FAQs, gallery,
  image paths)
- `lib/products.ts` — quote-only product catalog (14 products; typical
  specification classes only, exact model/brand/price confirmed on enquiry)
- `lib/contactValidation.ts` — contact form schema (Yup) and service options
- `lib/utils.ts` — `cn()` class-name helper
- `types/site.ts` — shared content types
- `hooks/` — client hooks (e.g. reduced-motion preference)

Static libraries from the rules that are intentionally not used yet: TanStack
Query / Axios (no API — content is local and static), Zustand (no global
client state), Socket.IO / Firebase (no realtime features), next-themes (the
design uses a fixed palette with dark sections), Framer Motion (GSAP is the
animation library per project requirement).

## Editing content

- **Phone numbers, email, address, social links:** `lib/config.ts`
- **Services, FAQs, system types, gallery, images:** `lib/constants.ts`
- **Photos:** client photos live in `public/`; reference them from
  `lib/constants.ts` (paths are URL-encoded there). Keep filenames unchanged.
- **Colors and fonts:** theme tokens in `app/globals.css`; fonts (Sora +
  Inter) are loaded in `app/layout.tsx`.

## Deployment

Any Node host that supports Next.js 16 works (e.g. Vercel). Before launch:

1. Activate the form inbox: submit the contact form once on the live site,
   then open the business email (`nazirmuhammad64@gmail.com`) and click
   "Activate Form" in the email FormSubmit sends. Until that one-time
   click, FormSubmit holds submissions instead of delivering them.
2. Replace the text/SVG wordmark in `components/shared/Logo.tsx` with the
   client's logo file if one is supplied.
3. Add the production domain as `metadataBase` in `app/layout.tsx` and
   generate `sitemap.xml` / `robots.txt` for the domain.
4. Verify Google Business Profile reviews before adding any testimonials or
   ratings to the site.

## Reference material

`refrences/` contains the client brief (`about-client.txt`) and saved
reference pages used for design direction during the build. The site's code,
copy and design are original; no reference theme assets are used.
