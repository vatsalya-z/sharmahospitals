# AGENTS.md — Sharma Children And Maternity Hospital

Project instructions and guardrails for AI coding agents working in this repository.

## 1. Tech Stack & Architecture
- Framework: Next.js 15 (App Router) with React 19 & TypeScript (`strict: true`).
- Styling: Tailwind CSS v4 (`src/app/globals.css`) with `Poppins` (headings) and `Inter` (body).
- Icons: `react-icons/lu` across all components and pages (do not reintroduce `lucide-react` or other icon packs).
- Animations: `framer-motion` (keep animations subtle and always respect `prefers-reduced-motion`).
- Forms & Validation: `react-hook-form`, `@hookform/resolvers/zod`, and `zod` (`src/lib/validation.ts`).

## 2. Brand Identity & Design Rules
- Primary Medical Blue: `#0A6EBD`
- White: `#FFFFFF`
- Light Blue: `#E8F4FD`
- Dark Navy: `#12304A`
- Text Gray: `#536273`
- Light Background: `#F7FAFD`
- Border: `#E3EDF5`
- Mandatory Layout Rules:
  - Every section heading and subtitle must be center-aligned (`SectionHeading.tsx`).
  - Every primary CTA below a section must be center-aligned.
  - Maintain mobile-first responsive grids (`grid-cols-2` on mobile where readable, `sm:grid-cols-2`, `lg:grid-cols-3` / `lg:grid-cols-4`), `48px` (`min-h-12`) form inputs, `cursor: pointer` on interactive controls, and safe-area bottom padding for `StickyBottomBar.tsx`.
  - Keep `PageHero.tsx` consistent with `Hero.tsx` on main pages; never add homepage-style hero sections to `/blog/[slug]` article pages.

## 3. Data Authenticity & Compliance
- Verified NAP:
  - Name: Sharma Children And Maternity Hospital
  - Address: Badnera Road, Opposite Dussehra Maidan, Behind SBI Bank, Nawathe Plot, Rajapeth, Amravati, Maharashtra – 444605, India
  - Phone: `+91 72125 65747` (`tel:+917212565747`)
- Doctors: Only publish verified associated doctors (`Dr. Pranjal Rajesh Sharma` – MBBS, DGO; `Dr. Atharvashree Sharma` – General Physician). Do not invent qualifications, awards, or AI-generated doctor portraits.
- Gallery: Only use authentic hospital photographs stored in `public/images/gallery/`. Never substitute AI-generated interiors/exteriors as real hospital photos.
- Reviews: Never fabricate patient names, ratings, or quotes. Link to verified public platforms (Google Business Profile, Practo, Justdial).
- WhatsApp & Form Delivery: Only activate `wa.me` links when `NEXT_PUBLIC_WHATSAPP_NUMBER` is configured with a verified WhatsApp-enabled mobile number.

## 4. Build & Troubleshooting (Windows)
- If Next.js hits a stale cache error (`ENOENT` in `.next/cache` or `/_not-found` invariant), clear `.next` first:
  ```powershell
  Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
  npm run build
  ```
- Always run `npx tsc --noEmit` and `npm run build` after structural changes.
