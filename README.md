# Innovative Work Solutions: website

Next.js (React) website. Every page is pre-rendered as HTML on the server, so search engines can read all the content.
The requirements checklist is in `REQUIREMENTS.md`, what the team must provide is in `TEAM-REQUIREMENTS.md`, and Analytics/Search Console setup is in `LAUNCH-SETUP.md`.

## Run locally

```bash
npm install
cp .env.example .env.local    # then fill in the values (a ready .env.local with the public links is included)
npm run dev                   # http://localhost:3000
```

Production build: `npm run build && npm start`.

## Pages

| URL | Page |
|---|---|
| `/` | Our Story (home) |
| `/our-values` | Our Values & Our Promise |
| `/services` | Services overview with the rotating wheel and expandable categories |
| `/services/<slug>` | One SEO page per service category (generated automatically) |
| `/careers` | Careers + application form with CV upload |
| `/contact` | Complimentary consultation / contact form |
| `/privacy-policy`, `/terms-of-service` | Legal pages (drafts: approve before launch) |
| `/sitemap.xml`, `/robots.txt` | Generated automatically |

Old WordPress addresses (e.g. `/about-us`, `/service-2`, `/virtual-scribe`) redirect permanently to the new pages (`next.config.mjs`).

## Where to edit content

| What | File |
|---|---|
| Services (add a new category = add one object) | `lib/services.ts` |
| Figures (2K+ employees, 60% cost efficiency, languages, certifications) | `lib/site.ts` |
| Our Story photo carousel (auto-advances every 3 s) | `lib/gallery.ts` + images in `public/images/` |
| Social & map links (Facebook, Instagram, LinkedIn, Google Maps, WhatsApp) | environment variables (`.env.local` / hosting settings) |
| Styles, colours, animations | `app/globals.css` (brand colours are at the top) |
| Email templates | `app/api/contact/route.ts`, `app/api/apply/route.ts` |
| Extra service-page content (who it's for, why Egypt, FAQs) | `lib/service-content.ts` |
| Legal settings (retention periods, privacy email, governing law) | `LEGAL` in `lib/site.ts` |

## Environment variables

See `.env.example`. Needed before launch:

- `MARKETING_EMAIL`: receives consultation requests
- `HR_EMAIL`: receives job applications (CV attached)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`: the mail server used to send emails
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp number, digits only (until it is set, WhatsApp buttons open the contact form)
- `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL`: social pages (an icon is hidden if its link is empty)
- `NEXT_PUBLIC_GOOGLE_MAPS_URL`: head-office location; makes the address clickable
- `NEXT_PUBLIC_SITE_URL`: public address, e.g. `https://innovative-bpo.com`
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 ID (`G-…`). When set, a cookie banner appears and analytics only loads after a visitor accepts. Empty = no analytics, no banner.

If the SMTP settings are missing, the forms show a friendly "temporarily unavailable" message instead of failing silently.

## How the forms work

- **Consultation form** (`/contact`): validates input, then sends (1) the request to `MARKETING_EMAIL` with *Reply-To* set to the visitor, and (2) a branded welcome confirmation to the visitor.
- **Application form** (`/careers#apply`): accepts PDF/DOC/DOCX up to 5 MB (type and file signature are checked), then sends (1) the application with the CV attached to `HR_EMAIL`, and (2) a confirmation to the applicant.
- Spam protection: hidden honeypot field + rate limit per IP. You can add Cloudflare Turnstile later if spam appears.

## Deploy (recommended: Vercel)

1. Push this folder to a Git repository (GitHub/GitLab).
2. On vercel.com: **Add New Project** and import the repository (framework: Next.js, detected automatically).
3. **Settings > Environment Variables**: add the variables above.
4. Deploy and test both forms on the preview URL.
5. **Settings > Domains**: add `innovative-bpo.com` and `www.innovative-bpo.com` and update DNS at the domain registrar as Vercel instructs.
6. After going live: verify the domain in Google Search Console and Bing Webmaster Tools and submit `https://innovative-bpo.com/sitemap.xml`.

Any Node.js 20+ host also works (`npm run build && npm start`).

## Font

Readex Pro (SIL Open Font License, see `app/fonts/OFL-LICENSE.txt`) is self-hosted and used for everything.

## Rule: keep the project clean

Delete anything that is not used: unused images, files, code, styles and leftover test data. Nothing unused or replaced stays in the project (see `REQUIREMENTS.md`).
