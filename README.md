# School Server OS – Landing Page

A production-ready Next.js 14 landing page for School Server OS.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS 3**
- **Google Fonts** – Sora + DM Sans

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Tailwind base + custom utilities + font import
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main page assembling all sections
└── components/
    ├── Navbar.tsx         # Fixed top navigation
    ├── Hero.tsx           # Hero section with stats
    ├── HeroDevice.tsx     # Floating mini-PC mockup (client component)
    ├── DeviceMockup.tsx   # Full device showcase section
    ├── Features.tsx       # 6-card features grid
    ├── Benefits.tsx       # 3-block dark benefits section
    ├── CTA.tsx            # Call-to-action with gradient card
    ├── Footer.tsx         # Multi-column footer
    └── ScrollObserver.tsx # Intersection observer for scroll animations

public/
└── assets/               # Place product images here
```

## Design Tokens

| Token             | Value     |
|-------------------|-----------|
| Primary Blue      | `#0B3C5D` |
| Blue Mid          | `#155382` |
| Accent Teal       | `#1CA7A6` |
| Teal Light        | `#2ECECE` |
| Slate Background  | `#F8FAFC` |
| Slate Mid         | `#E2EBF3` |
| Text Dark         | `#0D1B2A` |
| Text Mid          | `#3B5266` |
| Text Muted        | `#7A94A8` |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Adding Real Product Images

Place images in `/public/assets/` and use Next.js `<Image>` component:

```tsx
import Image from 'next/image'

<Image
  src="/assets/device-mockup.png"
  alt="School Server OS Device"
  width={400}
  height={300}
  className="rounded-2xl shadow-device"
/>
```

Replace the SVG/CSS mockup in `DeviceMockup.tsx` and `HeroDevice.tsx` with real photos.

## Sections Overview

| Section       | File                  | Notes                                     |
|---------------|-----------------------|-------------------------------------------|
| Navbar        | `Navbar.tsx`          | Fixed, glassmorphism, responsive          |
| Hero          | `Hero.tsx`            | Full-height, stats, floating device       |
| Device        | `DeviceMockup.tsx`    | Product specs, animated device mockup     |
| Features      | `Features.tsx`        | 6-card hover grid                         |
| Benefits      | `Benefits.tsx`        | Dark section, 3-panel layout              |
| CTA           | `CTA.tsx`             | Gradient card with dual CTAs              |
| Footer        | `Footer.tsx`          | Multi-column with brand                   |

## Deployment

Deploy instantly to Vercel:

```bash
npx vercel
```

Or build a Docker container targeting Node 18+.