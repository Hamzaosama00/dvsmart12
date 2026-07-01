# DV Smart — Corporate Website

Premium, fully responsive corporate website for **DV Smart**, a Pakistan-based industrial engineering company founded by **Ayaz**, specializing in smart industrial machines: Solar Auto Cleaning, Smart Vending, Industrial Automation, and Custom Engineering.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS 4**, **shadcn/ui**, and **Framer Motion**.

---

## Deploy to Vercel (recommended)

The fastest path — no CLI, no local install:

1. **Push this folder to a GitHub repo** (recommended), OR zip it.
2. Go to **https://vercel.com/new**.
3. Import the repo. Vercel auto-detects Next.js. Use these defaults:
   - **Framework preset:** Next.js
   - **Build command:** `npm run build` (auto-detected — uses `next build --webpack` for stability)
   - **Output directory:** `.next` (auto-detected)
   - **Install command:** `npm install` (auto-detected)
4. **No environment variables are required.** The site is fully static — no database, no API keys needed.
5. Click **Deploy**. Live in ~2 minutes at `https://dv-smart-<your-suffix>.vercel.app`.

### Using the Vercel CLI

```bash
npm i -g vercel
cd dv-smart
vercel              # preview deploy
vercel --prod       # production deploy
```

### Using GitHub (recommended for ongoing updates)

```bash
cd dv-smart
git init
git add .
git commit -m "Initial commit — DV Smart corporate website"
git branch -M main
git remote add origin https://github.com/<your-user>/dv-smart.git
git push -u origin main
```
Then import the repo at https://vercel.com/new. Every `git push` to `main` auto-deploys.

---

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

---

## What's included

```
dv-smart/
├─ public/                  # Logo, favicon, robots.txt
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx         # Poppins + Inter fonts, SEO metadata
│  │  ├─ page.tsx           # Single-page composition of all sections
│  │  └─ globals.css        # DV Smart brand tokens (#178A43 / #1F2937 / #F8F9FA)
│  ├─ components/
│  │  ├─ sections/          # Navbar, Hero, About, FeaturedMachines, WhyChooseUs,
│  │  │                     # ManufacturingProcess, FeaturedProjects, Industries,
│  │  │                     # Testimonials, CTABanner, FAQ, Contact, Footer, TrustBar
│  │  ├─ floating/          # WhatsAppButton, BackToTop, StickyQuoteButton, InquiryPopup
│  │  └─ ui/                # 8 shadcn/ui components actually used (accordion, badge,
│  │                        # button, input, label, select, sonner, textarea)
│  └─ lib/data/content.ts   # All editable content: machines, projects, testimonials, FAQs
├─ next.config.ts           # Vercel-friendly (no standalone output)
├─ tailwind.config.ts
├─ tsconfig.json
├─ package.json             # 15 deps — slim, no Prisma, no Sharp, no unused UI lib
└─ README.md (this file)
```

---

## Why `next build --webpack`?

Next.js 16 defaults to **Turbopack** for builds, which is still maturing and can fail silently on Vercel's build infrastructure. The `--webpack` flag uses the battle-tested webpack bundler instead — slightly slower (8s vs 4s) but rock-solid on Vercel.

If you want to try Turbopack (faster builds), change the build script in `package.json` to `"build": "next build"`. If the Vercel build fails again, switch back to `--webpack`.

---

## Editing content

All machine specs, projects, testimonials, FAQs, contact details, and stats live in **one file**:

```
src/lib/data/content.ts
```

Update text/images there → save → the page hot-reloads. No CMS required.

### Brand colors (already wired into Tailwind tokens)

| Token | Hex | Use |
|---|---|---|
| Primary Green | `#178A43` | Buttons, accents, icons |
| Dark Charcoal | `#1F2937` | Body text, dark sections |
| Light Gray | `#F8F9FA` | Alternating section backgrounds |
| White | `#FFFFFF` | Default background |

### Typography

- Headings: **Poppins ExtraBold** (loaded via `next/font/google` in `src/app/layout.tsx`)
- Body: **Inter**

---

## Before you go live — quick checklist

- [ ] Replace placeholder contact info in `src/lib/data/content.ts` (`companyInfo` object)
  - `phone`, `whatsapp`, `email`, `address`, `hours`
- [ ] Swap the testimonial portraits and quotes for real customer photos + reviews
- [ ] Wire the **Contact form** to a real backend — currently it shows a success overlay without persisting. Options:
  - [Resend](https://resend.com) for email notifications (easiest — add an API route at `src/app/api/contact/route.ts`)
  - [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres) to store inquiries
  - A Google Sheet via a small API route
- [ ] Generate real PDF assets for **Company Profile** and **Product Catalogue** download buttons in the footer
- [ ] Replace the Google Map embed (`src=…&q=Hayatabad+Industrial+Estate+Peshawar`) with the actual office coordinates in `src/components/sections/Contact.tsx`
- [ ] Update social media links in `src/components/sections/Footer.tsx` (currently all set to `#`)
- [ ] Add a real domain under **Vercel → Settings → Domains** (e.g. `dvsmart.com.pk`)

---

## Performance & SEO

- ✅ Mobile-first responsive (verified at 390px / 768px / 1440px)
- ✅ Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`)
- ✅ Open Graph + Twitter card metadata in `src/app/layout.tsx`
- ✅ `robots.txt` in `public/`
- ✅ Lazy-loaded images (`loading="lazy"`), eager hero with `fetchPriority="high"`
- ✅ Web Vitals-friendly: no layout shift, slim dependency tree, fonts via `next/font`
- ✅ All images use descriptive `alt` text for accessibility

---

## License

Proprietary — © DV Smart. All rights reserved.
