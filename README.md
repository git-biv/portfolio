# 🚀 Habib Alfiansyah — Personal Portfolio Website

A modern, responsive personal portfolio website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Icons, and the React Bits Lanyard component. Designed to showcase the work and skills of an IT Support & Graphic Designer.

---

## 📋 Table of Contents

- [Project Description](#-project-description)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Getting Started](#-getting-started)
- [Dependencies](#-dependencies)
- [Customization Guide](#-customization-guide)
- [Theme System](#-theme-system)
- [Responsive Design](#-responsive-design)
- [Best Practices](#-best-practices)

---

## 📌 Project Description

**Project Name:** Habib Alfiansyah Portfolio
**Purpose:** A single-page application (SPA) portfolio website to present professional identity, skills, and contact information for Habib Alfiansyah — IT Support & Graphic Designer.

### Features

- Full-screen sections (100vh per section on desktop)
- Dark / Light mode toggle with localStorage persistence
- Theme-aware animated technology network background
- Interactive 3D Lanyard card component (React Bits)
- Typing animation cycling through professional roles
- Glassmorphism UI throughout all sections
- Fully responsive mobile-first layout
- Smooth scrolling with active section nav highlight
- Contact form with client-side validation
- Component-based, scalable architecture

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | ^19 | UI framework |
| TypeScript | ^5 | Type safety |
| Vite | ^8 | Build tool and dev server |
| Tailwind CSS | ^4 | Utility-first styling |
| Framer Motion | ^12 | Animations and transitions |
| React Icons | ^5 | Icon library |
| Three.js / R3F | latest | 3D Lanyard component |
| @react-three/rapier | latest | Physics simulation |

---

## 📁 Folder Structure

```
portfolio/
├── public/                          # Static public assets
│   └── vite.svg
│
├── src/
│   ├── assets/
│   │   └── lanyard/
│   │       ├── card.glb             # 3D card model for Lanyard component
│   │       └── lanyard.png          # Lanyard band texture
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   │   └── Navbar.tsx           # Fixed top navbar with glassmorphism,
│   │   │                            #   theme toggle, hamburger menu
│   │   │
│   │   ├── Home/
│   │   │   ├── Home.tsx             # Hero section: name, typing animation, CTAs
│   │   │   ├── Lanyard.tsx          # React Bits Lanyard 3D physics card
│   │   │   └── Lanyard.css          # Lanyard wrapper responsive styles
│   │   │
│   │   ├── About/
│   │   │   └── About.tsx            # About section: bio description, highlight cards
│   │   │
│   │   ├── Skills/
│   │   │   └── Skills.tsx           # Skills grid: glassmorphism cards with icons
│   │   │
│   │   ├── Contact/
│   │   │   └── Contact.tsx          # Contact info list + message form with validation
│   │   │
│   │   └── Shared/
│   │       ├── NetworkBackground.tsx # Canvas animated node network background
│   │       └── SectionWrapper.tsx   # Reusable scroll-reveal section container
│   │
│   ├── hooks/
│   │   ├── useTheme.ts              # Dark/light toggle hook with localStorage
│   │   ├── useTypingAnimation.ts    # Cycling typing effect hook
│   │   └── useScrollSpy.ts         # Active section detection on scroll
│   │
│   ├── data/
│   │   └── portfolio.ts             # All portfolio content: skills, contacts, nav
│   │
│   ├── types/
│   │   └── index.ts                 # Shared TypeScript interface definitions
│   │
│   ├── global.d.ts                  # Type declarations for .glb, .png, meshline, R3F
│   ├── vite-env.d.ts                # Vite client type reference
│   ├── App.tsx                      # Root component: wires theme + all sections
│   ├── App.css                      # Minimal app-level overrides
│   ├── index.css                    # Global CSS: variables, resets, utilities
│   └── main.tsx                     # React entry point
│
├── index.html                       # HTML shell with Inter font preload
├── vite.config.ts                   # Vite config: Tailwind plugin, .glb asset support
├── tsconfig.json                    # Root TypeScript config
├── tsconfig.app.json                # App TypeScript compiler options
├── package.json                     # Dependencies and scripts
└── README.md                        # This file
```

### Key Files Reference

| File | Description |
|---|---|
| `src/data/portfolio.ts` | Central data file — all content lives here |
| `src/hooks/useTheme.ts` | Theme state manager with localStorage persistence |
| `src/global.d.ts` | Type declarations for .glb, .png, meshline, R3F ThreeElements |
| `src/components/Shared/NetworkBackground.tsx` | Canvas animation, theme-aware node graph |
| `src/components/Home/Lanyard.tsx` | Full React Bits Lanyard physics card implementation |

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher (LTS recommended)
- npm v9+ or pnpm / yarn

### 1. Clone Repository

```bash
git clone https://github.com/habibalfiansyah/portfolio.git
cd portfolio
```

### 2. Install Dependencies

```bash
npm install
```

The Lanyard component requires `three`, `meshline`, `@react-three/fiber`, `@react-three/drei`, and `@react-three/rapier`. These are all listed in `package.json` and installed automatically.

### 3. Run Development Server

```bash
npm run dev
```

Open http://localhost:5173 in your browser. The dev server supports hot module replacement (HMR).

### 4. Build for Production

```bash
npm run build
```

Output is generated in the `dist/` folder, ready for static hosting (Vercel, Netlify, GitHub Pages, etc.).

### 5. Preview Production Build Locally

```bash
npm run preview
```

---

## 📦 Dependencies

### Core

| Package | Purpose |
|---|---|
| `react` | Declarative component UI framework |
| `react-dom` | React DOM renderer |
| `typescript` | Static type checking |
| `vite` | Fast build tool with HMR dev server |

### Styling

| Package | Purpose |
|---|---|
| `tailwindcss` | Utility-first CSS framework (v4) |
| `@tailwindcss/vite` | Official Vite plugin for Tailwind v4 integration |

### Animation

| Package | Purpose |
|---|---|
| `framer-motion` | Production-ready motion library for React. Powers scroll reveals, hover effects, typing cursor, page transitions, and floating animations |

### Icons

| Package | Purpose |
|---|---|
| `react-icons` | Comprehensive SVG icon library. Sub-packages used: `fa` (Font Awesome), `fa6`, `si` (Simple Icons), `md` (Material Design), `io5` (Ionicons), `hi` (Heroicons) |

### 3D and Physics — Lanyard Component

| Package | Purpose |
|---|---|
| `three` | Core WebGL 3D engine |
| `meshline` | Smooth mesh-based line rendering for the lanyard band |
| `@react-three/fiber` | React renderer for Three.js scenes |
| `@react-three/drei` | Helper abstractions for R3F: GLTF loader, texture, environment lighting |
| `@react-three/rapier` | Rigid body physics simulation for rope joints and ball colliders |

---

## 🎨 Customization Guide

### Personal Information

Edit `src/data/portfolio.ts`:

```typescript
export const personalInfo = {
  name: 'Your Full Name',
  title: 'Your Job Title',
  tagline: 'Your Personal Tagline',
};
```

### Typing Animation Words

```typescript
// src/data/portfolio.ts
export const typingWords: string[] = [
  'IT Support',
  'Graphic Designer',
  'Web Developer',
  'Your Custom Role',
];
```

### About Description

```typescript
// src/data/portfolio.ts
export const aboutDescription = `Your bio text here. Write as much as needed.`;
```

### Skills List

Add or remove entries from the `skills` array in `src/data/portfolio.ts`:

```typescript
export const skills = [
  { name: 'HTML', category: 'frontend', color: '#E44D26' },
  { name: 'Your Skill', category: 'tools', color: '#hexcolor' },
];
```

Then register the matching icon in `src/components/Skills/Skills.tsx`:

```typescript
// 1. Import the icon at the top
import { SiYourIcon } from 'react-icons/si';

// 2. Add to the skillIconMap object
const skillIconMap = {
  'Your Skill': { icon: SiYourIcon as React.ElementType, color: '#hexcolor' },
};
```

### Contact Information and Social Links

```typescript
// src/data/portfolio.ts
export const contactInfo: ContactInfo[] = [
  {
    type: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
    icon: 'MdEmail',
  },
  {
    type: 'GitHub',
    value: 'github.com/yourusername',
    href: 'https://github.com/yourusername',
    icon: 'FaGithub',
  },
  // Update href and value for each platform
];
```

### Profile Avatar

The navbar and About section currently use emoji placeholders (`🧑‍💻`). To use a real photo:

**Step 1:** Add your image to `src/assets/avatar.png`

**Step 2:** In `src/components/Navbar/Navbar.tsx`, replace the emoji span with:

```tsx
import avatarImg from '../../assets/avatar.png';

// Replace the emoji element:
<img
  src={avatarImg}
  alt="Habib Alfiansyah"
  style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
/>
```

**Step 3:** Repeat the same replacement in `src/components/About/About.tsx` for the about card avatar.

### Lanyard Card Face

To display a custom image on the 3D card:

```tsx
// src/components/Home/Home.tsx
<Lanyard
  position={[0, 0, 20]}
  gravity={[0, -40, 0]}
  frontImage="/my-card-front.png"
  backImage="/my-card-back.png"
  imageFit="cover"
/>
```

Place the images in the `public/` folder. Alternatively, edit `src/assets/lanyard/card.glb` directly at https://modelviewer.dev/editor/.

### Theme Accent Colors

All colors are CSS custom properties defined in `src/index.css`:

```css
:root {
  /* Light mode */
  --accent: #2563eb;        /* Change to your preferred blue */
  --accent-light: #3b82f6;
  --bg-primary: #ffffff;
}

.dark {
  /* Dark mode */
  --accent: #22c55e;        /* Change to your preferred green */
  --accent-light: #4ade80;
  --bg-primary: #030712;
}
```

---

## 🌙 Theme System

### How It Works

The theme system is powered by `src/hooks/useTheme.ts` and works as follows:

1. **On first load**, the hook reads from `localStorage` key `'portfolio-theme'`
2. **If nothing is stored**, it falls back to the OS `prefers-color-scheme` media query
3. **Theme is applied** by toggling the `.dark` class on the `<html>` element
4. **On every toggle**, the new value is saved to `localStorage` for persistence across page refreshes

```typescript
// Usage in App.tsx
const { isDark, toggleTheme } = useTheme();
```

The `isDark` boolean is passed as a prop to all section components. This allows theme-aware inline styles to coexist with CSS variable-based styles.

### CSS Variable Architecture

CSS custom properties defined on `:root` handle the light theme. The `.dark` selector overrides them for dark mode. Because CSS variables cascade, all glassmorphism cards, backgrounds, and text elements update automatically when the class toggles.

### Theme Toggle

The toggle button lives in `src/components/Navbar/Navbar.tsx`. It calls `onToggleTheme` (received from `App.tsx`) and animates between the sun and moon icons using Framer Motion's `AnimatePresence`.

### Theme Configuration Reference

| Variable | Light Mode | Dark Mode |
|---|---|---|
| `--bg-primary` | `#ffffff` | `#030712` |
| `--bg-secondary` | `#f8fafc` | `#0f172a` |
| `--text-primary` | `#0f172a` | `#f1f5f9` |
| `--text-secondary` | `#475569` | `#94a3b8` |
| `--accent` | `#2563eb` (blue) | `#22c55e` (green) |
| `--glass-bg` | `rgba(255,255,255,0.65)` | `rgba(15,23,42,0.6)` |
| `--node-color` | `rgba(37,99,235,0.45)` | `rgba(34,197,94,0.45)` |

---

## 📱 Responsive Design

The site is built with a **mobile-first** approach. Larger viewport styles are applied progressively.

### Breakpoints Used

| Label | Width Range | Grid Behavior |
|---|---|---|
| Mobile | up to 540px | 1–2 column, stacked sections |
| Tablet | 541px – 900px | 2–3 column grids |
| Desktop | 901px and above | Full 2-column hero, 4-column skills |

### Section-Level Behavior

**Home (Hero)**
- Desktop: two-column layout — text left, Lanyard right
- Mobile: stacked — Lanyard appears above the text for visual impact

**About**
- Desktop: avatar card alongside bio text, 3-column highlights below
- Mobile: avatar stacks above text, highlights collapse to 1 column

**Skills**
- Desktop: 4-column grid
- Tablet: 3-column grid
- Mobile: 2-column grid

**Contact**
- Desktop: two columns — contact info cards left, message form right
- Mobile: stacked vertically, full-width

### Navbar Behavior

- Desktop: horizontal pill-style nav links
- Mobile: hamburger menu (`≡` icon) with animated dropdown panel

### Lanyard on Mobile

The Lanyard CSS wrapper uses a constrained height on mobile:

```css
@media (max-width: 768px) {
  .lanyard-wrapper {
    height: 55vw;
    min-height: 280px;
    max-height: 420px;
  }
}
```

The physics simulation runs at 30fps on mobile (`timeStep: 1/30`) versus 60fps on desktop for battery efficiency.

---

## ✅ Best Practices

### Component Architecture

Each page section is a self-contained component that:
- Accepts `isDark: boolean` as its only external prop
- Manages its own `useInView` animation trigger
- Uses inline styles for theme-aware dynamic values
- Contains scoped `<style>` blocks for responsive grid overrides

### Reusable Components

| Component | Location | Description |
|---|---|---|
| `SectionWrapper` | `components/Shared/` | Wraps any section with a scroll-triggered fade-up reveal |
| `NetworkBackground` | `components/Shared/` | Canvas background, instantiated once in `App.tsx` |

### Custom Hooks

| Hook | File | Description |
|---|---|---|
| `useTheme` | `hooks/useTheme.ts` | Theme state with localStorage persistence |
| `useTypingAnimation` | `hooks/useTypingAnimation.ts` | Configurable cycling typing effect |
| `useScrollSpy` | `hooks/useScrollSpy.ts` | Viewport-based active section tracking |

### Performance Optimization

- `NetworkBackground` cancels `requestAnimationFrame` on unmount to prevent memory leaks
- Lanyard reduces device pixel ratio and physics step rate on mobile
- `useInView` with `once: true` prevents re-animating elements already in view
- Framer Motion uses GPU-composited properties (`transform`, `opacity`) exclusively
- Native CSS `scroll-behavior: smooth` used instead of a JS scroll library
- Three.js environment `blur={0.75}` reduces reflection resolution cost

### Accessibility

- All interactive elements have `aria-label` attributes
- Keyboard navigation preserved with visible focus rings
- Color contrast meets WCAG AA standards in both themes
- `::selection` color respects the active accent for consistency
- Semantic HTML elements used (`<section>`, `<nav>`, `<main>`, `<h1>`–`<h3>`)

### TypeScript Conventions

- `verbatimModuleSyntax` enabled — use `import type` for type-only imports
- `as const` used for literal type narrowing
- Component props typed with explicit `interface` definitions
- Global declarations for `.glb`, `.png`, `meshline`, and R3F ThreeElements in `global.d.ts`
- `as React.ElementType` casts used for dynamic icon rendering from record maps

---

## 📜 License

This project is for personal portfolio use. Feel free to fork and adapt it for your own portfolio with attribution.

---

## 👤 Author

**Habib Alfiansyah**
IT Support & Graphic Designer
*Passionate about Technology and Digital Creativity*

- Email: habib.alfiansyah@email.com
- LinkedIn: linkedin.com/in/habibalfiansyah
- GitHub: github.com/habibalfiansyah
- Instagram: @habib.alfiansyah

---

*Built with React, TypeScript, and Framer Motion — 2026*
