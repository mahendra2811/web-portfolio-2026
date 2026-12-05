# Performance and memory audit

## Scope

Read-only performance and lifecycle review of the current codebase, plus one production `next build` to refresh route bundle measurements. No UI or product behavior was changed for this audit. The image optimization already performed earlier is included in the current build.

## Production bundle measurements

The report below comes from `.next/diagnostics/route-bundle-stats.json` after a production build on 2026-12-05. The compressed column is calculated by gzip-compressing the route's listed first-load chunks; it is a useful transfer estimate, not the exact Brotli response size from Vercel.

| Route | First-load JS, raw | Approx. gzip |
|---|---:|---:|
| `/` | 945 KiB | 291 KiB |
| `/projects` | 916 KiB | 281 KiB |
| `/portfolio/gaadipulse` | 845 KiB | 260 KiB |
| `/contact` | 875 KiB | 269 KiB |
| `/blog` | 857 KiB | 264 KiB |
| `/studio/[[...tool]]` | 6,116 KiB | 1,913 KiB |

The Sanity Studio route is the clear outlier, but it is isolated to `/studio`. The other public routes share a base first-load cost of roughly 260 KiB gzip, with additional route-specific code. These measurements do not by themselves indicate a defect; field data and route waterfalls should guide any deeper change.

## Memory and lifecycle review

### No obvious unbounded leak found

The inspected event listeners, `IntersectionObserver`, `ResizeObserver`, intervals, and most timers have matching cleanup. The page-level Three.js scene is dynamically imported and created through React Three Fiber's declarative `Canvas`; it is not loaded on most low-capability/mobile cases, and declaratively mounted geometry/materials are disposed on unmount by the renderer.

This is a source review, not a runtime heap soak test. It cannot rule out browser-, device-, driver-, or third-party-specific retained memory.

### Small cleanup opportunities

- `src/components/three/useScrollFade.ts`: schedules a `requestAnimationFrame` but does not cancel a still-pending frame when the component unmounts. At most one callback is queued due to its `ticking` guard; this is a small lifecycle cleanup, not evidence of accumulating growth.
- `src/components/blog/PostContent.tsx`: the code-copy feedback timeout is not cleared on unmount. It is a single 2-second timer per click, so the risk is low; a ref-backed cleanup would make lifecycle behavior fully explicit.
- `src/components/three/SculptureCaustics.tsx`: `frames={Infinity}` deliberately keeps caustics updating while the desktop homepage scene is mounted. This is ongoing GPU/render work, not a demonstrated memory leak. Profile GPU memory and frame time before changing it because it affects the hero visual.

### Existing good cleanup patterns

- `FloatingTechIcons` cancels its animation frame, removes window/document listeners, and disconnects its resize observer.
- `BlogGrid` cleans its debounce timer, keyboard listener, and intersection observer.
- `BlogAnalytics` removes scroll, visibility, and unload listeners.
- `SkillsOverview` disconnects its resize observer and unsubscribes from the motion value.
- `PortfolioLoader`, `DeferredVfx`, `useHeavyVisuals`, and `Counter` clear owned timers or idle callbacks.

## Safe next optimization priorities

1. **Reduce the shared client base.** Root layout includes client providers and global client widgets (`Navbar`, `PortfolioLoader`, `ScrollProgress`, `BackToTop`, `DeferredVfx`, analytics). Inspect route manifests and move features to the narrowest route/layout that needs them. This can reduce common JavaScript without changing page appearance, but test each route after any refactor.
2. **Keep visual libraries route-scoped.** The homepage Three.js scene is already dynamically imported; retain that boundary. Sanity Studio's large bundle is route-specific and should remain isolated from regular portfolio routes.
3. **Review Sanity Studio production delivery.** If Studio is rarely used, consider hosting it on a separate protected subdomain/project or loading it only behind authentication. This is an operational decision and can affect access flow, so measure before changing.
4. **Use production transfer encodings.** Inspect Vercel's actual Brotli responses and route waterfalls; the gzip estimates here are conservative approximations.
5. **Run a browser memory soak.** In Chrome DevTools, capture a baseline heap, visit home → projects → project details → blog → back home repeatedly, then leave the homepage open with the 3D scene for several minutes. Compare post-GC JS heap, DOM nodes, listener counts, detached nodes, and WebGL/GPU memory. A stable plateau matters more than a single high reading.
6. **Complete two small cleanups separately.** Cancel the pending animation frame in `useScrollFade` on unmount and clear the copy-feedback timeout in `PostContent`. These changes should not alter visible UI or normal behavior.
7. **Validate mobile runtime behavior.** Track INP, long tasks, and memory on a lower-end Android device, particularly on the homepage and blog grid.

## Build observation

`npx next build` completed successfully, including TypeScript and static generation. Next.js warned that multiple lockfiles exist and inferred `/Users/pooniya0092/Documents/p_project/mahendra portfolio new/package-lock.json` as the workspace root while the app also has its own `package-lock.json` and `bun.lock`. Set the intended Turbopack root explicitly or resolve the lockfile layout in a separate maintenance change to make builds deterministic.

The route bundle data and `.next` output are ignored build artifacts, not committed deliverables.

## Limitations

- No browser heap profiling, WebGL profiling, Lighthouse run, or Vercel field metrics were collected.
- Gzip sizes approximate transfer sizes; Vercel commonly negotiates Brotli and cache behavior varies by route and browser.
- Bundle sizes are tied to this dependency lockfile and build environment; remeasure after dependency updates.
