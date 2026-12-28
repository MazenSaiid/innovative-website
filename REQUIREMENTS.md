# Innovative BPO Website: Requirements & Acceptance Checklist

> **Build status (Dec 2026):** website built in this folder (Next.js). See `README.md` to run and deploy. Items marked `[x]` were implemented and verified in a full test run (forms + emails with a test mail server, carousel timing, rotating wheel, hover colours, no sideways scrolling at 360–1920 px, titles/descriptions/H1/structured data, sitemap, robots, redirects). Remaining items need information from the team (section 11) or happen at launch.

> Single source of truth for the new innovative-bpo.com build. Every item below must be ticked before launch.
> Status legend: `[ ]` to do · `[~]` in progress · `[x]` done and verified

---

## Rule: no unused or leftover content

> **Mandatory for every change.** Delete anything the website does not use. Do not leave unused, replaced, modified-but-unused or "just in case" content in the project:
> - images, fonts or files in `public/` that no page references
> - components, functions, constants, types, icons or CSS rules that nothing imports or uses
> - old copies, backups, commented-out code, test values in `.env.local`, temporary or downloaded files
>
> Check before every hand-over: `npx tsc --noEmit --noUnusedLocals --noUnusedParameters` must pass, and every file in `public/images/` must be referenced in the code.

- [x] Unused images removed (agent, contact, handshake, hero1, hero2, logo-stacked)
- [x] Unused code removed (icons `up`/`pen`, `countItems`, `shortName`, `presence`, `.f-note` style)

---

## 0. Decisions

| Topic | Decision |
|---|---|
| Platform | Web app built with **Next.js (React)**. Every page is pre-rendered on the server as real HTML that search engines can crawl (not a client-only SPA). Each page has its own URL (`/`, `/our-values`, `/services`, `/careers`, `/contact`), replacing the reference's `#hash` navigation. |
| Hosting | Vercel (recommended) or any Node host. Deploy from Git. |
| Font | **Readex Pro**, one family for everything (headings, body, buttons, header, forms, footer). No other fonts. |
| Structure | Follow the page structure and content of the team's reference site (`Innovative Work Solutions.html`): Our Story (home), Our Values, Services, Careers, Contact. Company name: **Innovative Work Solutions**. |
| Site language | English only (no translation). |
| Brand | Follow *Brand Manual Final 2.pdf* (logo, colours, gradients, graphic elements). |

---

## 1. Brand & visual design

- [x] Use **only** the brand-manual colours:
  - Primary: Deep Navy `#001c44`, Bright Aqua `#19fae1`, Strong Blue `#0a6afb`
  - Secondary (accents only): Warm Orange `#ffbf00`, Bright Yellow `#ffff00`, Vibrant Orange-Red `#ff5700`
  - Gradient 1 (Aqua → Cyan): `#12baeb` → `#17f1e0`
  - Gradient 2 (Royal → Deep Blue): `#14cde8` → `#1279f3`
- [x] Logo used per manual (primary / secondary / white variation on dark), with correct clear space.
- [x] Brand graphic elements (organic "molecule" shapes, waves) used as decorative/animated backgrounds.
- [x] **One font only (Readex Pro)**, including the header and the *Book your complimentary consultation* button.
- [x] Styling and colours improved where possible, but always within the palette above.

## 2. Animations & interactivity (every page)

- [x] Every page has at least one signature animation (scroll reveal, animated shapes, counters, etc.).
- [x] **Buttons:** on hover, colours swap/invert (e.g. navy ↔ aqua) with a smooth transition; visible focus state for keyboard users.
- [x] **Cards:** hover lift + glow/border animation; entrance animation on scroll.
- [x] **Our Services page:** the service wheel **rotates, including its icons** (not only the dotted line). Icons stay upright while orbiting. Pauses on hover.
- [x] Animations respect `prefers-reduced-motion`.
- [ ] Animations must not hurt performance (target Lighthouse Performance ≥ 90 on mobile).

## 3. Layout & alignment

- [x] All cards aligned on a grid: equal heights per row, titles/text/buttons line up horizontally and vertically.
- [x] **Services grid is future-proof:** adding new services (with short or long text) never breaks the layout. Cards keep equal height, buttons are pinned to the bottom, text is clamped/balanced, and the grid reflows cleanly (1 / 2 / 3 / 4 columns).
- [x] Room reserved in content/data for the **additional services** the team will send later (services stored in one data file, so adding one = adding one entry).
- [x] Homepage bullet points properly aligned with their text (icon and first line on the same baseline, wrapped lines indented).
- [x] Footer re-organised (clear columns: brand, pages, services, contact, social, newsletter/legal).

## 4. Content updates

- [x] Languages we support (Why Egypt section): **Arabic, English, Spanish, French, German, Dutch, Italian** (replaces Arabic, English, Spanish, German, Russian, Italian, Bengali). Language count stat updated to match.
- [x] Employee count: **2K+ employees** (replaces 5K+).
- [x] Cost efficiency: **60%** (replaces 25%).
- [ ] Additional services: placeholders ready, to be filled when the team sends the content.

## 5. Our Story page

- [x] High-quality background image: the **Innovative building photo** (sharp on large/retina screens; served in modern formats).
- [x] Overlay text "**Let's grow together**" kept exactly the same.
- [x] **Image carousel** for additional photos: autoplays every **3 seconds**, loops, pauses on hover/touch, swipe on mobile, dots/arrows.
- [~] Images in the **Our Story** and **Why Egypt** cards replaced with higher-quality images *(temporary images in place; final high-resolution photos still needed, see section 11)* (licensed stock, e.g. Unsplash/Pexels, matching the brand look).

## 6. Social links & WhatsApp

- [x] Facebook: https://www.facebook.com/profile.php?id=61578282573110
- [x] Instagram: https://www.instagram.com/innovativewsbpo/
- [ ] WhatsApp: number **TBD** *(until set, WhatsApp buttons open the contact form)*
- [x] LinkedIn: https://www.linkedin.com/company/innovative-ws/
- [x] Facebook, Instagram, LinkedIn and WhatsApp icons in the **header and the footer** on every page.
- [x] WhatsApp also available as a floating button, visible and accessible on all pages and devices.

## 7. Forms & emails

### 7.1 Book your complimentary consultation / Contact form
- [x] The *Book your complimentary consultation* button (everywhere) routes to the contact form.
- [x] Fields: **Name, Email, Phone, Company, Service of interest** (dropdown of the service categories), **Message**.
- [x] The form is styled with the site's brand colours and look (not plain white), with clear labels, validation and success/error states.
- [ ] On submit:
  - [x] Email with the submission details to the **marketing team** *(built and tested; set `MARKETING_EMAIL` when the address is provided)*
  - [x] Confirmation email to the **user**: friendly welcome message confirming we received the request and someone will contact them shortly.
- [x] Spam protection (Cloudflare Turnstile or reCAPTCHA + honeypot), server-side validation, rate limiting.

### 7.2 Careers: Apply now
- [x] *Apply now* opens an application form: name, email, phone, position, message, **CV upload** (PDF/DOC/DOCX, size limit).
- [ ] On submit:
  - [x] Email with applicant details + CV attachment to the **HR team** *(built and tested; `HR_EMAIL` = jobs@innovativewsbpo.com)*
  - [x] Confirmation email to the applicant.
- [x] Same styling, validation and spam protection as the contact form.

### 7.3 Email delivery
- [~] Sent server-side through Google Workspace SMTP from **no-reply@innovativewsbpo.com** (built). Waiting for IT to create no-reply@ (with an App password) and to confirm SPF/DKIM/DMARC so mail doesn't land in spam. Replies to confirmation emails go to marketing@ / HR.
- [x] Recipient addresses stored in environment variables (easy to change, never in the code).

## 8. Responsive (same content on all devices)

- [x] Mobile, tablet, laptop and desktop all show **the same content**: nothing hidden on smaller screens.
- [x] Tested widths: 360, 390, 768, 1024, 1366, 1440, 1920 px; portrait + landscape.
- [x] No horizontal scrolling; tap targets ≥ 44 px; readable text without zoom.

## 9. SEO (so key pages rank for our services)

### 9.1 Crawlability & indexing
- [x] Every page is server-rendered/static HTML (content visible without JavaScript).
- [x] `robots.txt` allows crawling; `sitemap.xml` lists every page in every language.
- [x] Canonical URLs on every page; no duplicate pages (old `/service-2/`, `/privacy-policy-2/` 301-redirected).
- [x] Old WordPress URLs mapped with **301 redirects** to the new pages (keep existing Google rankings).
- [ ] Google Search Console + Bing Webmaster Tools verified; sitemap submitted; key pages inspected and indexed.

### 9.2 On-page
- [x] Every page has a unique, clear **title** (≤ 60 chars) and **meta description** (≤ 155 chars).
- [x] Exactly **one H1** per page; logical H2/H3 hierarchy (checked).
- [x] Descriptive image `alt` text; images served as WebP/AVIF and lazy-loaded (Next.js Image).
- [x] Open Graph + Twitter card tags (title, description, image) for social sharing.
- [x] Structured data (JSON-LD): Organization/ProfessionalService (address, WhatsApp number, email, map coordinates), Service, BreadcrumbList and FAQPage. JobPosting will be added once real job openings exist.
- [x] Clean, keyword-rich URLs (e.g. `/services/inbound-customer-support`).
- [x] Internal links between related services, industries and the contact page.

### 9.3 Content for ranking
- [x] Each service gets its own page with 790–960 words (intro, who it's for, why Egypt, how we work, full service list, benefits, FAQs). Marketing to review wording: what it is, benefits, process, industries, FAQs, call-to-action.
- [ ] Target keywords, for example: *BPO company Egypt*, *call center outsourcing*, *customer support outsourcing*, *nearshore/offshore BPO*, *multilingual call center*, *outbound telemarketing services*, *technical support outsourcing*, *back office outsourcing*, *healthcare BPO*, *virtual medical scribe*, *outsourcing to Egypt*.
- [ ] "Why Egypt" page expanded (talent pool, languages, time zones, cost advantage, 60% cost efficiency).
- [~] FAQ sections on Home and every service page done (with FAQ rich results); Contact page FAQ optional.
- [ ] Blog/Insights section ready for regular articles (replacing the old demo posts).
- [ ] Google Business Profile for each office (local SEO).

### 9.4 Performance (Core Web Vitals)
- [ ] LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mobile.
- [ ] Lighthouse: Performance ≥ 90, SEO = 100, Accessibility ≥ 95, Best Practices ≥ 95.

## 10. Quality review before launch

- [ ] Code reviewed by a person (not only AI-generated): structure, security, form handling, no secrets in code.
- [ ] All links, buttons and forms tested.
- [ ] Cross-browser: Chrome, Safari (iOS/macOS), Firefox, Edge.
- [ ] Accessibility: keyboard navigation, focus states, contrast (WCAG AA), screen-reader labels.
- [~] Analytics (GA4) + cookie consent: built and tested (banner appears and analytics loads only after Accept). Needs the GA Measurement ID (see `LAUNCH-SETUP.md`).
- [x] Pre-launch crawl test done (see `SEO-REVIEW.md`): no issues on 10 pages
- [ ] Final crawl test (after deployment) (e.g. Screaming Frog) confirms titles, descriptions, H1s, canonicals, hreflang and status codes.

## 10b. Legal pages

- [x] Privacy Policy (`/privacy-policy`) and Terms of Service (`/terms-of-service`): Salma Amr's final versions (December 2026), linked in the footer and from both forms. The inquiries/privacy email is still to be decided (Marketing, BD and IT); marketing@ is shown until then.
- [x] Required consent checkbox on both forms (unticked by default, links to the Privacy Policy), also checked on the server; the team emails record the consent.

## 10c. Team feedback on the first draft (December 2026)

- [x] Social icons (header and footer) use the website colours: white logos, aqua on hover; the floating WhatsApp button uses the brand aqua
- [x] Our Story and Why Egypt cards on the home page: navy and yellow cards, as in the design
- [x] "Let's Grow Together" centred and glowing on the Our Story hero
- [x] Extra "Healthcare Operations" label removed from the healthcare service list
- [x] Languages are not listed anywhere except the FAQs; everywhere else the website shows "9+ languages"
- [x] Innovative at a glance: larger HIPAA and ISO 27001 badges; languages figure changed to 9+
- [x] Our Values: coloured dots around the wheel removed; value cards in blue, aqua and navy (design layout)
- [x] Why Egypt cards rebuilt as fitted cards of different sizes (no empty space); Cost Efficiency full width with the 60% figure
- [x] Careers form: Position and About you removed (name, email, phone and CV remain); HR email updated to match
- [x] One card palette across the website (blue, aqua, navy, yellow, light): values, promise, careers, services cards and complete service lists

## 11. Open items (needed from the team)

> Full list to send to the team: `TEAM-REQUIREMENTS.md`

- [x] Reference site HTML/content: saved as `Innovative Work Solutions.html`
- [ ] Marketing team email (contact form)
- [ ] HR team email (applications)
- [ ] WhatsApp number
- [ ] Additional services content
- [ ] High-resolution company photos (office/building/team), if available
- [x] LinkedIn page URL
- [x] Head office contact details (32 El-Nozha, Al Golf, Nasr City, Cairo Governorate 11757, Egypt · WhatsApp +1 (516) 965-0805 · marketing@innovativewsbpo.com). The address opens Google Maps. Shown in the footer, on the Contact page and in structured data.
- [ ] USA and India office addresses (if they should be listed)
- [ ] Open positions for the Careers page (if any)
- [ ] Hosting/domain access for deployment and DNS
