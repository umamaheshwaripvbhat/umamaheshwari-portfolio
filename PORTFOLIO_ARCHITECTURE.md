# IMMERSIVE DEVELOPER PORTFOLIO — SYSTEM ARCHITECTURE
**Visual Concept:** The Digital Engineering Studio  
**Target:** Senior-level creative technologist & software engineering portfolio  
**Author:** Umamaheshwari PV Bhat  
**Architecture Version:** 1.4.0 (Torque-Inspired Studio Sections + Kinetic Gyroscope)  

---

## 1. Architectural Principles

1. **Modular Scalability**: Every feature is built as an independent, self-contained module. Future stages (e.g., Terminal, Project Explorer, Algorithm Visualizer) attach cleanly to established section anchors without refactoring foundation code.
2. **Single Source of Truth**: All personal details, project metadata, links, availability status, and role definitions reside strictly in `src/config/portfolio.config.ts`. Components consume config via strongly typed interfaces.
3. **No Arbitrary Values**: Color, spacing, typography, and motion adhere to CSS design tokens and Tailwind utility configurations.
4. **Performance by Default**: 
   - WebGL / Three.js canvases are wrapped with intersection observers and window resize debouncing.
   - Animation lifecycles clean up animation frames, event listeners, and GPU contexts upon unmount.
   - Support for `prefers-reduced-motion` is baked into motion primitives.
5. **Theme Continuity**: Dual-theme engine (Dark default, Light studio) driven by CSS variables on `<html>` with zero flash of unstyled theme (FOUT/FOIT) and `localStorage` persistence.

---

## 2. Technology Stack & Decision Matrix

| Layer | Technology | Choice Rationale |
| :--- | :--- | :--- |
| **Framework** | **React 19** | Component-driven architecture, latest concurrent rendering, optimized reconciliation. |
| **Language** | **TypeScript 5.x** | Strict type safety for portfolio configurations, project models, and component props. |
| **Build Tool** | **Vite 6 / 8** | Sub-second HMR, optimized Rollup production bundling, native ES modules. |
| **Styling** | **Tailwind CSS + Custom CSS Variables** | Utility-first agility combined with CSS custom properties for instant theme switching. |
| **Animation** | **Framer Motion** | Declarative layout animations, physics-based springs, gesture tracking, entrance orchestration. |
| **3D / Creative** | **Three.js (Custom WebGL)** | Lightweight, direct control over shader uniforms, geometry lifecycles, and particle physics without bulky wrappers. |
| **Icons** | **Lucide React** | Consistent, lightweight, accessible icon set with uniform stroke and bounding box. |

---

## 3. Directory Structure

```text
/
├── PORTFOLIO_ROADMAP.md         # Master roadmap across all 13 stages
├── PORTFOLIO_ARCHITECTURE.md    # Architectural specification & decisions
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── public/
│   ├── favicon.svg
│   ├── avatar.png
│   ├── profile.jpg
│   └── ...
└── src/
    ├── app/                     # Main App container & root providers
    ├── config/                  # Central portfolio configuration & constants
    │   └── portfolio.config.ts
    ├── types/                   # TypeScript interfaces & schema definitions
    │   └── portfolio.types.ts
    ├── styles/                  # Global CSS, Tailwind base & design tokens
    │   └── globals.css
    ├── hooks/                   # Custom reusable React hooks
    │   ├── useTheme.ts
    │   ├── useScrollSpy.ts
    │   ├── useMediaQuery.ts
    │   └── useReducedMotion.ts
    ├── components/
    │   ├── layout/              # Footer, SectionDivider
    │   ├── navigation/          # FloatingNav, MobileDrawer, ThemeToggle
    │   ├── hero/                # HeroSection, HeroVisual, RoleSwitcher, CTAs, AvailabilityWidget
    │   ├── about/               # ProfileCard, ProfileSnapshot, ExploringCard, DeveloperPhilosophy, InterestsGrid
    │   ├── studio/              # WorkflowSection, ScopeSection, CollaborationModes, FaqSection
    │   ├── background/          # StudioBackground, TechGrid, AmbientGlow
    │   └── ui/                  # Button, Badge, GlassCard, Modal, Tooltip
    ├── sections/                # Section placeholders and active implementations
    │   ├── HeroSection.tsx
    │   ├── AboutSection.tsx     # (Implemented in Part 2)
    │   ├── ProjectsPlaceholder.tsx  # (Prepared for Part 3)
    │   ├── PlaygroundPlaceholder.tsx# (Prepared for Part 6)
    │   ├── JourneyPlaceholder.tsx   # (Prepared for Part 10)
    │   └── ContactPlaceholder.tsx   # (Prepared for Part 12)
    └── utilities/               # Helper functions, math, class merging
        └── cn.ts
```

---

## 4. Design System & Design Tokens

### Color Palette: "The Digital Engineering Studio"

```css
:root {
  /* Dark Theme (Default) */
  --bg-primary: #07080c;
  --bg-secondary: #0d0f17;
  --surface-base: #111420;
  --surface-elevated: #181d2e;
  --surface-glass: rgba(17, 20, 32, 0.75);
  
  --border-subtle: rgba(255, 255, 255, 0.07);
  --border-active: rgba(168, 85, 247, 0.4);
  
  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  
  /* Accents */
  --accent-violet: #8b5cf6;
  --accent-violet-glow: rgba(139, 92, 246, 0.25);
  --accent-cyan: #06b6d4;
  --accent-cyan-glow: rgba(6, 182, 212, 0.2);
  
  --status-available: #10b981;
}

[data-theme='light'] {
  /* Light Studio Theme (Architectural, intentional) */
  --bg-primary: #f8fafc;
  --bg-secondary: #f1f5f9;
  --surface-base: #ffffff;
  --surface-elevated: #ffffff;
  --surface-glass: rgba(255, 255, 255, 0.85);
  
  --border-subtle: rgba(0, 0, 0, 0.08);
  --border-active: rgba(124, 58, 237, 0.4);
  
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;
  
  --accent-violet: #7c3aed;
  --accent-violet-glow: rgba(124, 58, 237, 0.15);
  --accent-cyan: #0891b2;
  --accent-cyan-glow: rgba(8, 145, 178, 0.12);
  
  --status-available: #059669;
}
```

### Typography Hierarchy
- **Display / Headers**: `Outfit`, `Space Grotesk`, sans-serif (`font-display`).
- **Body Text**: `Inter`, sans-serif (`font-sans`).
- **Telemetry / Code / Badges**: `JetBrains Mono`, `Fira Code`, monospace (`font-mono`).

---

## 5. Component & Naming Conventions

- **Component Files**: PascalCase (e.g. `HeroSection.tsx`, `FloatingNav.tsx`).
- **Hook Files**: camelCase prefixed with `use` (e.g. `useTheme.ts`).
- **Configuration & Types**: kebab-case or PascalCase with descriptive suffix (e.g. `portfolio.config.ts`, `portfolio.types.ts`).
- **CSS Utility Helper**: `cn(...)` utilizing `clsx` and `tailwind-merge` for clean conditional class compositions.

---

## 6. Integration Contract for Future Stages

1. **Sections Navigation Anchors**:
   - `#home` -> Part 1 Hero
   - `#about` -> Part 2 About & Ecosystem
   - `#projects` -> Part 3 Projects & Case Studies
   - `#terminal` -> Part 4 Developer Terminal & Command Palette
   - `#playground` -> Part 6 Algorithm Visualizer & UI Labs
   - `#journey` -> Part 10 Timeline & Résumé
   - `#contact` -> Part 12 Contact & Easter Eggs
2. **Adding New Sections**:
   - Implement the component in `src/sections/`.
   - Mount inside `src/App.tsx` within the `<main>` tag.
   - The `FloatingNav` active-section observer detects viewport entry automatically.
3. **Configuration Expansion**:
   - All additional content (e.g. blog posts, project case studies, certificates) must be typed in `portfolio.types.ts` and registered in `portfolio.config.ts`.
