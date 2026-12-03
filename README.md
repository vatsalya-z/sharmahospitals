# Sharma Children And Maternity Hospital — Official Website

A production-ready, mobile-native Next.js multi-page website for Sharma Children And Maternity Hospital, located at Badnera Road, Opposite Dussehra Maidan, Behind SBI Bank, Nawathe Plot, Rajapeth, Amravati, Maharashtra – 444605, India.

---

## Tech Stack

- Framework: Next.js 15 (App Router, Server Components, Metadata API)
- Language: TypeScript
- Styling: Tailwind CSS v4 + `clamp()` fluid typography
- Fonts: Google Fonts — `Poppins` (headings) & `Inter` (body)
- Icons: `react-icons` (`react-icons/lu`)
- Animations: Framer Motion (with `prefers-reduced-motion` support)
- Forms & Validation: React Hook Form + Zod
- Image Optimization: `next/image` with WebP/AVIF support

---

## Pages & Routes

| Route | Description |
|---|---|
| `/` | Homepage with Hero, Trust Highlights, About, 6 Medical Services, Doctors, Why Choose Us, Gallery Preview, Latest Blogs, Swipeable Verified Patient Feedback Slider, Location & Google Map, Home FAQs, and Final CTA |
| `/about` | Hospital introduction, healthcare philosophy, maternal & child care focus, associated doctors, hospital gallery preview, and About FAQs |
| `/doctors` | Dedicated Doctors directory (`Dr. Pranjal Rajesh Sharma` & `Dr. Atharvashree Sharma`), clinical specialties, patient-first pillars, Doctors FAQs, CTA, and Hospital Map |
| `/blog` | Health education blog with featured article, category filtering, live search, Load More pagination, and Blog FAQs |
| `/blog/[slug]` | 8 statically generated (SSG) health articles with table of contents, medical disclaimer, article-specific FAQs, and related articles |
| `/gallery` | Categorized hospital gallery featuring 8 authentic hospital photos and a fullscreen swipeable lightbox |
| `/contact` | Verified address, `+91 72125 65747` click-to-call, OPD timings, embedded Google Map, Directions link, Contact FAQs, and WhatsApp-ready appointment enquiry form |
| `/privacy-policy` | Website privacy policy and medical disclaimer |
| `/api/contact` | Server-side validated & rate-limited contact API endpoint |
| `/sitemap.xml` & `/robots.txt` | Dynamic XML sitemap and crawler directives |
| `/llms.txt` & `/llms-full.txt` | Public AI discoverability references |

---

## Key Features

- Mobile-Native UI/UX: Compact sticky header, Framer Motion slide-in mobile drawer, `48px` touch-friendly form fields, 2-column mobile card grids, and a safe-area-aware sticky bottom bar (`Call`, `WhatsApp`, `Appointment`).
- WhatsApp Appointment & Enquiry Redirect: Validates all enquiry fields with Zod and formats Patient Name, Mobile Number, Email, Enquiry Type, Preferred Date, and Message into a structured WhatsApp message when `NEXT_PUBLIC_WHATSAPP_NUMBER` is configured.
- SEO + AEO + GEO: Unique per-page metadata, canonical URLs, Open Graph & Twitter tags, `Hospital`, `WebSite`, `Physician`, `Article`, `BreadcrumbList`, and `FAQPage` JSON-LD schemas, plus internal linking (`RelatedPages`) and `keywordMap.ts`.

---

## Project Structure

```text
├── AGENTS.md
├── public/
│   ├── llms.txt
│   ├── llms-full.txt
│   └── images/
│       ├── blogs/          # Educational blog thumbnails
│       ├── doctors/        # Placeholder for authentic doctor portraits
│       ├── gallery/        # Authentic hospital photographs (8 images)
│       └── hospital/       # Hero clinical image
└── src/
    ├── app/                # App Router pages, API route, sitemap, robots, globals.css
    ├── components/         # Layout, Home, Doctors, Blog, Gallery, SEO, and Common components
    ├── data/               # Verified hospital, doctors, services, gallery, blogs, FAQs, keywordMap
    ├── lib/                # SEO schemas, internal links, and Zod validation
    └── types/              # Shared TypeScript interfaces
```

---

## Environment Variables (Optional)

Create a `.env.local` file when deploying to enable optional integrations:

```env
NEXT_PUBLIC_SITE_URL=https://sharmamaternityhospital.in
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
GOOGLE_SITE_VERIFICATION=
BING_SITE_VERIFICATION=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
CONTACT_WEBHOOK_URL=
CONTACT_WEBHOOK_TOKEN=
RESEND_API_KEY=
CONTACT_RECIPIENT_EMAIL=
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm run start
```

If you encounter a stale `.next` cache error on Windows:

```powershell
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm run dev
```
