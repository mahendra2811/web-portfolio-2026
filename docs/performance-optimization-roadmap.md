# Website Performance Optimization Roadmap

## Goal

Make the portfolio feel fast on mobile and desktop, reduce image transfer and JavaScript work, and keep the current pages and visual quality intact. This project is a Next.js 16.2.2 app deployed to Vercel (`vercel.json` uses region `bom1`) with local project media, Sanity content, Supabase-backed admin, analytics, and a Three.js hero.

## Current baseline observed

- `public/` is approximately **128 MB** across 265 files; `public/projects/` is approximately **119 MB**.
- Many project screenshots and banners are PNGs; several exceed 1 MB. The largest examples include the GaadiPulse portfolio graphics (~2 MB each) and several project screenshots.
- `public/projects/bmi-calculator/888.mp4` is approximately **7.6 MB**.
- The app uses `next/image` in many key surfaces, but public asset files still ship at their original size when referenced directly in markup or as CSS backgrounds.
- The homepage hero dynamically imports Three.js, which is a good start, but the complete Three.js stack is still needed on the main route. `DeferredVfx`, smooth scrolling, Framer Motion and icon libraries also add client-side work.
- Three font families are registered globally through `next/font/google` (Outfit, Plus Jakarta Sans, JetBrains Mono).
- Vercel headers currently set basic security headers but do not declare explicit long-lived caching for immutable media.

This is a repository inspection baseline, not a Lighthouse measurement. Capture field data and lab data before and after implementation.

## Prioritized plan

### P0 — Measure before changing

1. Record a mobile Lighthouse run for `/`, `/projects`, `/projects/gaadipulse`, and one blog page. Capture LCP, INP, CLS, TTFB, total transfer, image transfer, JS transfer, and long tasks.
2. In Chrome DevTools Network, note the largest image and script requests, whether images are served as AVIF/WebP, and cache headers.
3. Save a baseline bundle report from the production build. Keep the report out of the public site.
4. Repeat the same runs after each phase on the same device profile and network throttling.

### P1 — Optimize images and video

1. Inventory every asset by actual format, dimensions, byte size, and its usage route. Preserve originals in an archive or source asset location; do not blindly recompress logos, text-heavy diagrams, or transparent artwork.
2. For photographs and UI screenshots, generate WebP or AVIF derivatives at the largest rendered width plus a 2x variant. Keep PNG only where transparency or sharp flat-color/text rendering requires it. Use quality tests at representative sizes before replacing anything.
3. Create small card/thumbnail derivatives for project grids instead of downloading full-size detail screenshots. Typical targets: card 640–900 px wide; detail media sized to its actual display width, with a 2x ceiling.
4. For screenshot galleries, lazy-load below-the-fold images and use accurate `sizes`. Keep only the actual above-the-fold LCP candidate eager/high priority. Avoid preloading every hero image.
5. Replace the 7.6 MB video with a compressed, correctly sized MP4/WebM if it is actually used. Add a poster, `preload="none"` (or metadata only where needed), and ensure playback is user initiated unless there is a strong UX reason otherwise.
6. Audit CSS backgrounds and raw `<img>` usage: use `next/image` when its optimizer fits; otherwise explicitly produce appropriately sized modern-format derivatives and set intrinsic dimensions/aspect ratio to prevent layout shift.
7. Add a repeatable asset report to the workflow so new uploads do not reintroduce multi-megabyte display assets.

### P2 — Put static media on a CDN

**Recommended first path: keep Vercel and use Vercel's static asset CDN.** The app already deploys to Vercel, and public files are served from its CDN. First optimize and cache the files already served there; a separate vendor is not automatically faster and adds migration/configuration work.

1. Configure long-lived immutable caching for versioned media filenames (content hash in filename), for example `Cache-Control: public, max-age=31536000, immutable`. Do not apply immutable caching to mutable URLs such as `/brand/logo.png` unless filenames change whenever content changes.
2. Let Next Image Optimization serve responsive AVIF/WebP variants for local and Sanity images where useful; verify the production response format, cache status, and Vercel image-optimization usage/cost.
3. If the asset library continues to grow or bandwidth/egress becomes a cost issue, move media to an image CDN (Cloudinary, ImageKit, or Cloudflare Images/R2 + image transformation). Compare current contract, transformation support, global delivery, monthly cost, upload workflow, and migration effort before choosing.
4. Keep image URLs centralized in a helper/data layer. Use a configurable public asset base URL so local development and CDN production URLs resolve consistently.
5. Migrate in batches: create derivatives, upload, compare visual output and dimensions, update a small set of routes, verify all sizes and theme variants, then migrate the remainder. Keep a rollback path until a release is stable.
6. Restrict remote image patterns to the exact chosen hosts. Do not allow arbitrary user-provided remote URLs through the image optimizer.

### P3 — Reduce client JavaScript and main-thread work

1. Create a production bundle analyzer report, then rank actual client chunks by size and route usage. Optimize measured hot paths rather than removing dependencies by guesswork.
2. Keep Three.js and postprocessing out of routes that do not need them. The homepage already dynamically imports `HeroScene`; additionally gate it by visibility/idle time and provide the existing CSS backdrop as the usable fallback. Respect reduced-motion and low-power/mobile settings.
3. Audit `DeferredVfx`, `SmoothScrollProvider`, `PortfolioLoader`, cursor effects and scroll widgets. Load below-fold or decorative effects only when visible/idle; avoid global client providers if only one route uses them.
4. Ensure route-specific portfolio pages do not import homepage-only visual code. Keep page content server-rendered and isolate only interactive islands as client components.
5. Review Framer Motion and icon imports in client components. Prefer CSS for simple transitions and ensure imports remain tree-shaken; remove unused packages only after confirming no route depends on them.
6. Review analytics and tag-manager loading. Keep nonessential third-party scripts deferred and avoid injecting duplicate analytics implementations/events.
7. Measure fonts: retain only needed families, weights and subsets. Prefer self-hosted/subset fonts if they improve repeatability and avoid runtime font requests; inspect generated font files and CSS before changing.

### P4 — Rendering, caching and delivery details

1. Identify routes that can be statically generated or cached. Keep dynamic rendering only where user/session/data freshness requires it (admin and contact operations are candidates for dynamic behavior).
2. Confirm Sanity queries use appropriate revalidation and caching rather than uncached requests on every navigation. Keep webhook revalidation for content updates if already configured.
3. Review cache headers for static hashed assets, Next image variants, HTML and API routes separately. Never cache personalized/admin responses as public.
4. Set explicit image dimensions/aspect ratios and reserve ad/embed/media space to prevent CLS.
5. Use responsive image `sizes` values that reflect actual CSS breakpoints. Avoid defaulting every image to full viewport width.
6. Add preload only for the true LCP image/font. Avoid preloading every image or font weight.

## Suggested delivery sequence

1. **Baseline and inventory** — measurements, asset usage map, route bundle report.
2. **Safe image wins** — convert the heaviest visible photographic/screenshots to responsive derivatives, add thumbnails, lazy-load galleries, optimize video.
3. **Caching** — immutable filenames for versioned media and correct CDN cache headers; verify cache hits in production.
4. **JavaScript** — move/gate visual effects and trim route-level client dependencies based on bundle report.
5. **CDN decision** — decide whether Vercel CDN is enough after the above; migrate to a dedicated image CDN only with measured benefit.
6. **Regression review** — compare page screenshots, responsive layouts, image quality, accessibility, and performance metrics.

## Acceptance criteria

- No broken media across all project cards, detail pages, galleries, and blog pages.
- No noticeable quality loss in screenshots, logos, text-heavy diagrams, or transparent assets.
- Above-the-fold LCP image is correctly sized, prioritized, and served in an efficient format.
- Gallery/detail images do not download at full original resolution when displayed small.
- Large files and cache behavior are measured; cacheable immutable assets return long-lived cache headers.
- No increase in CLS; no new console errors; admin/auth behavior remains unchanged.
- Mobile Lighthouse Core Web Vitals targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 under field conditions when data volume permits. Treat these as targets, not guarantees from a single lab run.
- Store before/after reports and note deployment region, device profile, and test date for reproducibility.

## Operational safeguards

- Preserve source assets and keep a rollback mapping until the new media paths are verified.
- Do not bulk-delete source media based on file size alone; check code, content records, CSS and CMS references first.
- Do not move assets to a third-party CDN before checking privacy, vendor pricing, domain configuration, transformations, and cache invalidation.
- Verify `next/image` behavior and current Next.js 16 configuration against the installed docs before altering optimizer settings.
- Avoid caching admin pages, authenticated responses, contact submissions, or other personalized data publicly.

## Repository references

- `next.config.ts` — remote image host patterns and package-import optimization.
- `vercel.json` — current deployment region and response headers.
- `src/app/layout.tsx` — global fonts, analytics, smooth scrolling and deferred VFX.
- `src/components/sections/HeroSection.tsx` — dynamically loaded Three.js hero.
- `src/data/project-images.ts` and `src/data/projects.ts` — project media references.
- `public/projects/` — largest media collection.

## Vercel Hobby cost-control plan (keep hosting on Vercel)

The goal is to stay on Vercel Hobby and reduce the usage that can reach its included limits. There is no need to move the site to another host or add a separate CDN as the first step. Vercel's CDN serves deployment static files globally; optimizing the files reduces transfer usage while preserving that delivery path.

### Cost drivers to watch

- **Fast Data Transfer:** bytes delivered to visitors. Large original images, screenshots and video are the main avoidable contributors in this repo.
- **Image Optimization:** image transformations and cache activity. Current Vercel documentation lists Hobby included allowances of 5,000 transformations/month, 300,000 image cache reads/month and 100,000 image cache writes/month. Transformed image delivery also contributes transfer/edge usage. Check the live Billing dashboard because plan limits and billing terms can change.
- **Function/edge usage:** avoidable if static routes and assets are needlessly made dynamic or routed through functions. The site has API/admin needs, but public portfolio pages should remain static/cached where possible.
- **Build usage:** avoid unnecessary deployments and repeated builds during bulk media experiments; preview deployments can add build activity.

### Recommended actions in order

1. **Keep Vercel as host and CDN.** Do not add Cloudinary/ImageKit/Cloudflare solely for CDN delivery yet. A second vendor adds cost and operational work; compare only if actual Vercel transfer or image usage approaches its allowance.
2. **Shrink bytes before upload.** Convert suitable photographic screenshots to AVIF/WebP derivatives offline, compress video, and create display-sized card images. This reduces transfer whichever Vercel delivery method is used.
3. **Control image-transform variants.** Use a bounded set of rendered widths and quality values. Correct `sizes` attributes prevent requesting oversized variants. Avoid arbitrary query-string transforms or many slightly different widths that create cache misses/transformations.
4. **Choose image serving mode intentionally.** `next/image` is useful for responsive delivery, but Vercel's current image optimization has usage allowances. For assets already pre-generated at the correct size/format, consider `unoptimized` or a plain static URL to avoid redundant Vercel transformations. Keep `next/image` for images that benefit from responsive variants, and watch its usage in the dashboard. Do not disable optimization globally without comparing transfer size and mobile quality.
5. **Cache versioned media.** Vercel automatically caches static deployment files; use content-hashed filenames when possible so assets can safely have a long browser cache. Existing stable names can be replaced at deploy, but long browser TTLs can leave visitors holding an old copy, so add hashes before setting immutable browser caching. Confirm actual response headers with `curl -I` and Vercel request/usage analytics; don't assume a custom `Cache-Control` header reduces transfer billed for a first request.
6. **Keep public pages static where possible.** Review route rendering and Sanity fetch caching, but preserve dynamic behavior for contact APIs and authenticated admin pages. Static generation reduces function invocations and usually improves response speed.
7. **Remove unused media only after reference checks.** The `public/` folder is 128 MB in the repo, but deployment storage size is not the same as monthly transfer. Remove assets only when they are not referenced by code, CMS content, CSS, metadata, or external links.
8. **Set budget alerts and inspect usage.** Check Vercel Usage/Billing after releases and monthly; track Fast Data Transfer, Image Optimization, Edge Requests and Functions separately. Keep a buffer below included limits. Hobby plan and billing terms can change, so use the project/account dashboard as the authoritative current limit.

### Avoid these false savings

- Moving images to another CDN can just move the bill to that provider and still leave Vercel edge requests or functions in the request path.
- A smaller `public/` directory alone does not reduce monthly transfer unless the removed files would otherwise be requested.
- Caching improves repeat delivery and latency, but does not make the initial bytes disappear from transfer usage.
- Disabling `next/image` may reduce transform usage but increase transfer if clients then download oversized originals.
- Making every route dynamic to set custom headers can create function usage where static delivery was sufficient.

### Cost-focused acceptance checks

- Test the deployed site from a mobile profile and confirm rendered image dimensions match actual display sizes.
- Confirm only the hero/LCP image loads eagerly; galleries and below-fold assets are lazy.
- Confirm image URLs use a small, intentional set of widths and formats; repeat visits hit cache.
- Check Vercel usage before and after release for transfer and image optimization trends.
- Stay within current Hobby allowances with a reasonable margin under expected seasonal traffic; if usage approaches limits, optimize the dominant bytes first and then compare external image CDN economics.

### Vercel references

- [Vercel account plans](https://vercel.com/docs/plans)
- [Image optimization limits and pricing](https://vercel.com/docs/image-optimization/limits-and-pricing)
- [Vercel CDN cache](https://vercel.com/docs/caching/cdn-cache)
