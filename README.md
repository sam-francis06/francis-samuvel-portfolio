# Francis Samuvel C — Cybersecurity & Developer Portfolio

Personal cybersecurity and software engineering portfolio built with React 19, TypeScript, Vite, and Tailwind CSS 4.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Motion & Smooth Scroll:** Motion (`motion/react`), GSAP, Lenis
- **Icons:** Lucide React, Simple Icons

## Project Structure

```text
├── public/
│   ├── assets/
│   │   └── images/
│   │       ├── hero/            # Hero background image
│   │       ├── profile/         # About section portrait
│   │       ├── projects/        # Featured project previews
│   │       └── certificates/    # Verified credential & certificate images
│   └── Francis_Samuvel_Resume.pdf
├── src/
│   ├── animations/              # GSAP & Motion configuration
│   ├── components/              # Page sections and UI components
│   │   ├── kokonutui/           # Card stack & carousel primitives
│   │   └── ui/                  # Preloader & WebGL liquid-metal button
│   ├── config/
│   │   └── images.ts            # Centralized image path registry (IMAGES)
│   ├── data/                    # Profile, projects, skills, certifications, socials
│   ├── hooks/                   # Custom React hooks
│   ├── utils/                   # Filters, validation, resume export, and tests
│   ├── App.tsx                  # Application shell and section layout
│   ├── index.css                # Tailwind v4 theme & component styles
│   └── main.tsx                 # React entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Managing Images

All portfolio images live under `public/assets/images/` and are mapped in a single configuration file: `src/config/images.ts`.

- **Replace an existing image:** Drop the new file into `public/assets/images/<category>/` with the same filename — no code changes needed.
- **Change a filename or add a new image:** Update the path in `src/config/images.ts` (`IMAGES`) and reference it from `src/data/` or `src/components/`.

## Getting Started

**Prerequisites:** Node.js (v18+ recommended)

1. Install dependencies:
   ```bash
   npm install
   ```
   *(`.npmrc` sets `legacy-peer-deps=true` automatically.)*

2. Start the development server (`http://localhost:3000/`):
   ```bash
   npm run dev
   ```

## Scripts & Verification

- **Development server:** `npm run dev`
- **Production build:** `npm run build`
- **Preview production build:** `npm run preview`
- **TypeScript check:** `npm run lint` (runs `tsc --noEmit`)
- **Unit tests:**
  ```bash
  node ./node_modules/tsx/dist/cli.mjs --test src/utils/*.test.ts src/hooks/*.test.ts
  ```

> **Windows Note:** If your local folder path contains `&`, `cmd.exe` can split `npm run` scripts; invoke the underlying Node binaries directly (e.g., `node ./node_modules/vite/bin/vite.js --port=3000 --host=0.0.0.0` or `node ./node_modules/typescript/bin/tsc --noEmit`).
