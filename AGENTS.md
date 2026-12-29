<!-- intent-skills:start -->

## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:

- Run `npm exec --no -- intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `npm exec --no -- intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.

<!-- intent-skills:end -->

## Cinematic Full-Stack Applications — Agent Starter Guide

> **Project Initialization:** The user has already initialized and scaffolded this repository. **Do not** re-scaffold, re-init, or overwrite the base project setup. Inspect the existing files first and build directly inside the current structure.

### 1. Mandatory Skills to Load & Follow

Before writing code, read and follow the project's local and installed skills:

- **Stack Rules:** `.claude/skills/tanstack-neon-stack/SKILL.md` (TanStack Start, Neon PostgreSQL, Drizzle ORM, Zod, TanStack Form, Shadcn UI Base UI, Intlayer, Better Auth, Tailwind CSS, Axios).
- **Performance Rules (Lighthouse 90+):** `.claude/skills/cinematic-performance/SKILL.md` (screenshot-first 3D loading, idle-deferred WebGL, Meshopt/KTX2 budgets, zero-CLS GSAP/Lenis, Neon cold-start decoupling).
- **Design & Motion Skills:** Follow the specific MotionSites / Taste Skill / `frontend-design` / `emilkowalski/skills` assigned in the user's prompt.

### 2. Core Universal Requirements (Every Website)

- **Figma-First Fidelity:** Match the provided Figma frames, spacing, typography, and color variables 1:1.
- **Bilingual (EN & AR):** Use **Intlayer** (`.content.ts` files) for all copy and Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) for seamless LTR/RTL switching.
- **Light & Dark Themes:** Implement both modes using semantic CSS custom properties with a persistent toggle and verified WCAG contrast in both modes.
- **Screenshot-First 3D / Film Loading:** Always paint a compressed AVIF/WebP Frame-0 screenshot as the instant SSR LCP element, then idle-load and cross-fade the live 3D canvas or scroll sequence over it.

### 3. Standard Execution Workflow

1. **Plan First:** Inspect the repo, review the Figma design/specs, and confirm the Drizzle schema, routes, and design tokens before coding.
2. **Pass 1 (Static + Full-Stack):** Build semantic SSR routes, Drizzle schema, Zod validators, TanStack Start `.server.ts` functions, Better Auth, Intlayer EN/AR dictionaries, and Light/Dark tokens with real seeded data.
3. **Pass 2 (Cinematic Motion & 3D):** Wire GSAP ScrollTrigger + Lenis inside `gsap.context()` (`ctx.revert()` cleanup) and idle-mounted Three.js scenes with `IntersectionObserver` pausing and full GPU disposal.
4. **Visual & Performance QA (Playwright MCP):** Run Playwright MCP against the local dev/preview server at `1440×900` and `390×844` in **EN/AR** and **Light/Dark** modes. Verify zero console errors, zero horizontal overflow, instant Frame-0 paint, and `prefers-reduced-motion` support before finishing.
