# Personal Portfolio — Next.js 15 + TypeScript + Tailwind + Framer Motion

A premium, retro-futuristic portfolio built for engineers and researchers.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev
# → http://localhost:3000
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Main page — orchestrates all sections
│   └── globals.css         # Design tokens, utilities, keyframes
│
├── lib/
│   ├── data.ts             # ★ ALL CONTENT — edit this first
│   ├── utils.ts            # cn(), colorMap helpers
│   └── mode-context.tsx    # Engineering / Creative mode state
│
├── hooks/
│   ├── useTilt.ts          # 3D card tilt
│   └── useReducedMotion.ts # Respects prefers-reduced-motion
│
└── components/
    ├── effects/
    │   ├── BootSequence.tsx  # Loading animation
    │   └── CustomCursor.tsx  # Trailing cursor (desktop)
    ├── layout/
    │   ├── Navbar.tsx        # Nav + mode switcher
    │   └── Footer.tsx
    └── sections/
        ├── HeroSection.tsx
        ├── BentoGrid.tsx
        ├── LaboratorySection.tsx
        ├── AboutSection.tsx
        ├── StatsSection.tsx
        └── ContactSection.tsx
```

---

## Customising Content

### 1. Your profile, links and bio
Open `src/lib/data.ts` and update the `profile` object at the top of the file.
This controls your name, title, GitHub URL, email, location, and status.

### 2. Adding / editing projects
In `src/lib/data.ts`, edit the `projects` array.
Each project supports:
- `demoUrl` — live demo link
- `githubUrl` — source code link
- `videoUrl` — YouTube embed URL (e.g. `https://www.youtube.com/embed/VIDEO_ID`)
- `gifUrl` — path to a GIF in `/public/projects/yourproject.gif`

To add a demo video or GIF, uncomment the relevant block in
`src/components/sections/LaboratorySection.tsx` inside `ProjectModal`.

### 3. Timeline / About
Edit the `timeline` array in `src/lib/data.ts`.

### 4. Stats
Edit the `stats` object in `src/lib/data.ts`.
To connect live GitHub data, see the comments in `src/components/sections/StatsSection.tsx`.

### 5. Fonts
Fonts are declared in `src/app/layout.tsx`. Replace `Syne`, `DM_Sans`, and `Space_Mono`
with any Google Font. The CSS variables (`--font-display`, `--font-sans`, `--font-mono`)
are used throughout the codebase so a single change applies everywhere.

### 6. Colors
Edit the `colors` section in `tailwind.config.ts` — all neon accents, backgrounds,
and text tones are defined there as design tokens.

### 7. Boot messages
Edit the `BOOT_LINES` array at the top of `src/components/effects/BootSequence.tsx`.

---

## Connecting the Contact Form

The form in `ContactSection.tsx` is wired to log to console by default.
Replace the simulated delay with one of these:

**Formspree (easiest — no backend needed):**
```ts
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(fields),
})
if (res.ok) setFormState('sent')
else setFormState('error')
```

**Custom Route Handler (full control):**
Create `src/app/api/contact/route.ts` using Resend or SendGrid,
then POST to `/api/contact` from the form.

---

## Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect via Vercel dashboard:
# 1. Push this repo to GitHub
# 2. Import at vercel.com/new
# 3. Framework: Next.js (auto-detected)
# 4. Build command: npm run build (default)
# 5. Click Deploy
```

**Environment variables** (if using a contact form API):
Add them in Vercel Dashboard → Settings → Environment Variables.
Example: `RESEND_API_KEY=re_...`

---

## Adding Your Avatar

1. Place your photo at `public/avatar.jpg`
2. In `src/components/sections/BentoGrid.tsx`, find the About card and uncomment:
   ```tsx
   <Image src="/avatar.jpg" alt="Alex" width={64} height={64} className="rounded-2xl object-cover" />
   ```
   (Remove the emoji placeholder above it.)

---

## Adding Demo Videos / GIFs to Projects

1. For a GIF: place `public/projects/PROJECT_ID.gif`
   In `data.ts`: `gifUrl: '/projects/PROJECT_ID.gif'`

2. For YouTube: get the embed URL from Share → Embed
   In `data.ts`: `videoUrl: 'https://www.youtube.com/embed/VIDEO_ID'`

3. In `LaboratorySection.tsx` → `ProjectModal`, uncomment the video/GIF block.

---

## Performance Notes

- All animations respect `prefers-reduced-motion` via the `useReducedMotion` hook
- `whileInView` animations use `{ once: true }` to avoid re-triggering
- Custom cursor is hidden on touch devices automatically
- Fonts are loaded via `next/font` (zero layout shift, self-hosted)
- Background blobs use `pointer-events-none` and `will-change: transform`

---

## License

MIT — free to use and adapt for your own portfolio.
# About-Me
# About-Me
# About-Me
