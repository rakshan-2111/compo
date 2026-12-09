# Gravitax Innovations — Editorial Company Website

> **Software built with quiet weight.**  
> Minimal, editorial website for **Gravitax Innovations**, a software, mobile application, and web engineering practice in India.

---

## Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Typography & Styling:** `Cormorant Garamond` + `Inter` (`next/font/google`), Tailwind CSS (`#F5F3EE` warm paper, `#111111` charcoal ink, `#B89B5E` muted champagne gold, `#0E0E0E` / `#EDEAE3` dark section variant)
- **Motion:** Framer Motion (`cubic-bezier(0.22, 1, 0.36, 1)` masked headline reveals & clip-path image wipes) + Lenis smooth scroll, respecting `prefers-reduced-motion`
- **Content:** MDX case studies in `content/work/` via `next-mdx-remote` + `gray-matter`
- **Forms & API:** Multi-step quote brief (`react-hook-form` + `zod`) posting to `/api/contact` with optional **Supabase (free tier)** storage (`supabase/schema.sql`) and **Resend** / **Nodemailer SMTP** delivery
- **SEO:** Dynamic `sitemap.xml`, `robots.txt`, `opengraph-image`, and India `Organization` / `LocalBusiness` / `Service` JSON-LD

---

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

- `npm run dev` — Development server
- `npm run build` — Production build
- `npm run start` — Production server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run format` — Prettier formatting

---

## Mandatory `TODO` Placeholders to Replace Before Launch

1. **Social URLs** — `src/data/site.ts`:
   - Update `socials` (`linkedin`, `github`, `x`) with live profile links (email, phone, WhatsApp, and Padanthalumoodu address are already populated).
2. **Placeholder Software & Tech Photography (Unsplash)** — `src/data/site.ts`, `src/data/services.ts`, and `content/work/*.mdx`:
   - Marked `TODO` — replace Unsplash software/tech placeholders in `public/images/` with commissioned studio/project photography.
3. **Sample Blueprints** — `content/work/industrial-quotation-portal.mdx` & `content/work/field-dispatch-mobile.mdx`:
   - Marked `isPlaceholder: true` (`TODO`) — replace with verified client deployments.
4. **SunShine Info Case Details** — `content/work/sunshine-info.mdx` & `src/components/sections/sunshine-partner-section.tsx`:
   - Verified facts from `https://www.thesunshineinfo.com/` are included; unverified internal KPIs/screenshots/quotes are omitted and marked `TODO`.
5. **About & Legal Review** — `src/app/about/page.tsx`, `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`:
   - Add verified leadership details and obtain legal counsel sign-off.

---

## Adding a New Product & Animated Demo Scene

1. **Register product metadata** in `src/data/products.ts`:
   - Add the new slug to `ProductSlug` and append a `ProductItem` entry with `number`, `slug`, `name`, `category`, `summary`, `features`, `howItWorks`, and `whoItIsFor`.
2. **Create a scene module** under `src/components/products/demos/<slug>-scenes.tsx`:
   - Export a `DemoScene[]` array using `BrowserMockup`, `PhoneMockup`, `TypedText`, `CountUpValue`, and `DemoCursor` from `src/components/products/demos/ui-primitives.tsx`.
3. **Register the lazy loader** in `src/components/products/demos/registry.ts` under `demoLoaders`.

### Optional: Recording a Demo to MP4 (WhatsApp / LinkedIn)

The site runs crisp code-driven demos with zero heavy video bundles. If you want an MP4 clip to share on WhatsApp or LinkedIn:
1. Open `/products/<slug>` in Chrome (`npm run dev` or production URL).
2. Click **Restart** on the demo player and record the stage window using **QuickTime Player** (`Cmd + Shift + 5` on macOS) or **OBS Studio** at 60fps.
3. Convert or compress to MP4 (`ffmpeg -i recording.mov -vf "scale=1280:-2" -c:v libx264 -pix_fmt yuv420p -crf 20 demo.mp4`).
