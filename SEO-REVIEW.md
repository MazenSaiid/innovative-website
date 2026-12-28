# SEO Review: pre-launch (December 2026)

Automated crawl of the production build, starting from the home page and following every internal link,
plus a manual review of the code.

## Result: no blocking issues found on any of the 10 key pages

| Page | Title (chars) | Description | H1 | Words in HTML | Structured data |
|---|---|---|---|---|---|
| `/` | Innovative Work Solutions \| BPO Company in Egypt (48) | 145 | 1 | 813 | Organization/ProfessionalService, FAQPage |
| `/our-values` | Our Values: People First & Partnership \| Innovative (51) | 123 | 1 | 428 | Organization |
| `/services` | BPO Services: CX, Healthcare, Back Office & IT \| Innovative (59) | 125 | 1 | 374 | ItemList, Organization |
| `/careers` | Careers in Cairo: Join Our BPO Team \| Innovative (48) | 139 | 1 | 336 | Organization |
| `/contact` | Contact Us: Book a Free Consultation \| Innovative (49) | 151 | 1 | 261 | Organization |
| `/services/healthcare` | Healthcare BPO & Medical Scribe Services \| Innovative (53) | 147 | 1 | 651 | Service, BreadcrumbList, FAQPage |
| `/services/customer-support` | Call Center & Customer Support Outsourcing \| Innovative (55) | 145 | 1 | 579 | Service, BreadcrumbList, FAQPage |
| `/services/back-office` | Back-Office Outsourcing & Data Entry \| Innovative (49) | 141 | 1 | 544 | Service, BreadcrumbList, FAQPage |
| `/services/sales-business-support` | Telemarketing, Lead Generation & Tele-Sales \| Innovative (56) | 147 | 1 | 518 | Service, BreadcrumbList, FAQPage |
| `/services/business-solutions-it` | IT, Software & HR Outsourcing Services \| Innovative (51) | 128 | 1 | 535 | Service, BreadcrumbList, FAQPage |

## Checks performed

### Crawlability
- [x] All pages return HTTP 200; unknown URLs return a real 404.
- [x] All content is in the server-rendered HTML (readable without JavaScript); animations only add classes.
- [x] Every page is reachable through normal `<a href>` links (header, footer, in-page links); no orphan pages.
- [x] `robots.txt` allows everything except `/api/` and points to the sitemap.
- [x] `sitemap.xml` lists exactly the 10 crawlable pages, and every sitemap URL is linked from the site.
- [x] Old WordPress URLs return permanent redirects to the matching new pages.

### Indexability
- [x] No `noindex` (meta robots or `X-Robots-Tag` header) on any page.
- [x] A self-referencing canonical URL on every page (`https://innovative-bpo.com/...`).
- [x] `<html lang="en">` on every page.
- [x] Unique title (≤ 60 characters) and meta description (≤ 160 characters) on every page.

### Heading structure
- [x] Exactly one H1 per page.
- [x] No skipped levels (H1 → H2 → H3 → H4) on any page.
- [x] Service sub-lists use proper H3/H4 nesting on the service pages.

### Other
- [x] All images have `alt` text; images are served as AVIF/WebP and lazy-loaded below the fold.
- [x] Open Graph and Twitter card tags (with a 1200×630 preview image) on every page.
- [x] Valid JSON-LD on every page; head office address, WhatsApp number, email, map coordinates and social profiles (Facebook, Instagram, LinkedIn) are included.
- [x] Clean, keyword-focused URLs (e.g. `/services/healthcare`).
- [x] Mobile-friendly: no sideways scrolling from 360 px to 1920 px.

## Recommendations (not blocking)

1. **Expand content.** Service pages have 520–650 words and the Contact page has about 260. Adding 200–400 words per service page (process, industries, results) and a short FAQ on Contact will help rankings.
2. **Two similar headings on the home page**: "A Strategic Hub for Global Outsourcing" (card) and "A strategic hub for global outsourcing" (Why Egypt section), both taken from the reference content. Consider rewording one, e.g. "Why outsource to Egypt?".
3. **Old WordPress URLs with a trailing slash** (e.g. `/about-us/`) take two redirect hops (remove slash → new page). Google follows these fine; no action needed.
4. **After launch:**
   - verify the domain in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml` and request indexing of the 10 pages
   - create a Google Business Profile for the head office (32 El-Nozha, Al Golf, Nasr City) (local search and Maps)
   - run PageSpeed Insights on the live URL
   - add Google Analytics 4 with a cookie banner

The crawler used for this review is reproducible: build the site (`npm run build && npm start`), then crawl from `/`.
