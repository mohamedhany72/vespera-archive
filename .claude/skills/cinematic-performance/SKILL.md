---
name: cinematic-performance
description: Enforces Google Lighthouse 90+ (Mobile) performance guardrails for cinematic websites built with Three.js, GSAP ScrollTrigger, Lenis, and scroll-scrubbed media without sacrificing visual fidelity.
---

# Cinematic Performance Skill (Lighthouse 90+ Target)

Apply these rules whenever building, refactoring, or auditing cinematic hero sections, 3D WebGL scenes, scroll-scrubbed films, or GSAP/Lenis animations.

## 1. Screenshot-First 3D Loading (Mandatory LCP Rule)
**Never** let a WebGL canvas, 3D model, or raw video be the initial Largest Contentful Paint (LCP) element.
- **Always load a static screenshot/poster of the 3D object first** (compressed AVIF/WebP matching Frame 0 of the 3D scene) with explicit `width`, `height`, `fetchPriority="high"`, and `decoding="async"`.
- Render real, accessible HTML headlines and CTAs immediately in SSR above the poster—never block the viewport with a fake "Loading 0%–100%" splash curtain.
- **Staged Hydration:** Defer the Three.js scene via `React.lazy` + dynamic `import()` inside `requestIdleCallback` (with a `setTimeout` fallback) so Three.js never enters the initial SSR/hydration bundle or blocks Total Blocking Time (TBT).
- Once the 3D object finishes loading and renders Frame 0, **cross-fade the live WebGL canvas smoothly over the static screenshot**, then unmount or hide the poster cleanly.

## 2. Protect Total Blocking Time (TBT < 200ms)
- **Strict Code Splitting:** Lazy-load `three`, 3D scenes, and below-the-fold interactive configurators per route/section.
- **Pause Off-Screen & Hidden Tabs:** Attach an `IntersectionObserver` to every WebGL canvas and scroll-scrubbed section. Completely pause `requestAnimationFrame`, shader uniforms, and physics when out of view or when `document.hidden` is true.
- **Clean GPU Disposal:** In every React `useEffect` cleanup, explicitly dispose geometries, materials, textures, and the WebGL renderer to prevent GPU memory leaks across TanStack Start route transitions.

## 3. 3D Asset & GPU Budget
- **Prefer Meshopt over Draco:** Use Meshopt compression for faster main-thread decoding and lower TBT on mobile CPUs.
- **Texture Limits:** Cap textures at `1024x1024` where visual quality holds. Use **KTX2 / Basis Universal** for texture-heavy models (keeps GPU memory ~4x smaller) or WebP for lightweight textures.
- **Merge Static Meshes:** Combine static geometries sharing a material to minimize draw calls.
- **Adaptive Quality Tiers:** Clamp `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))` on desktop and `1.25` on mobile. Drop real-time shadows and post-processing passes first on low-power devices.

## 4. GSAP, Lenis & Scroll-Scrubbed Media (CLS = 0)
- **GPU-Composited Properties Only:** Animate `transform`, `opacity`, and `clip-path`. Never animate layout-triggering properties (`width`, `height`, `top`, `left`, `margin`).
- **Zero Layout Shift (CLS <= 0.10):** Assign explicit heights to sticky scroll stages (e.g., `h-[280vh]`) and explicit `width`/`height` or `aspect-ratio` to all images before JS runs.
- **ScrollTrigger Hygiene:**
  - Wrap all GSAP animations in `gsap.context()` inside `useEffect` and return `() => ctx.revert()`.
  - Debounce `ScrollTrigger.refresh()` on resize (mobile URL bar show/hide triggers constant resize events).
  - Call `ScrollTrigger.refresh()` once after `document.fonts.ready` resolves.
  - Reduce mobile `x`/`y` translation distances by ~50% to prevent horizontal overflow.
- **Scroll-Scrubbed Sequences:** Draw frames to a `<canvas>` inside `requestAnimationFrame` instead of scrubbing `<video>`. Render Frame 0 immediately as the LCP image, then progressively fetch remaining frames after paint.
- **Accessibility:** Always honor `prefers-reduced-motion: reduce` by disabling pinning, scrubbing, and 3D camera motion while keeping the static screenshot hero clean and readable.

## 5. Neon Cold-Start & Media Delivery
- **Decouple Hero SSR from Cold DB Queries:** Never block initial hero HTML waiting for a sleeping Neon Free compute (5-minute scale-to-zero). Stream below-the-fold database sections with Suspense/deferred loaders or cache public reads with `Cache-Control: s-maxage=60, stale-while-revalidate=300`.
- **CDN for Heavy Media:** Serve GLBs, KTX2 textures, AVIF/WebP screenshots, and frame sequences from static CDN / object storage (e.g., Cloudflare R2) with `immutable` caching—never from Postgres or app functions.

## 6. Verification Checklist
Before marking a cinematic build complete:
1. Test a **production build** (`npm run build`), never dev mode.
2. Run Lighthouse in **Mobile mode (4x CPU throttle)** and check the median of 3 runs.
3. Verify with Playwright MCP at `1440×900` and `390×844` that Frame 0 screenshot paints instantly with zero black flash, zero console errors, and zero horizontal overflow.