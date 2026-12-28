# Information & access needed from the team before launch

Please reply with each item below. Items marked ⚠ block the launch.

## 1. Email (forms)
- ✓ **Marketing inbox:** marketing@innovativewsbpo.com (receives consultation requests; also the contact email shown on the website).
- ✓ **HR inbox:** jobs@innovativewsbpo.com (receives job applications with CVs attached). Set on the website.
- ⚠ **Sending account `no-reply@innovativewsbpo.com`** (requested from Eng. Mouhab): a Google Workspace account that sends all website emails. It needs **2-Step Verification** and a Google **App password**, entered only in the website settings (`SMTP_PASS`). Visitors' replies go to marketing@ / jobs@ automatically.
- ⚠ **SPF / DKIM / DMARC** for innovativewsbpo.com (IT to confirm), so the website emails don't land in spam.

## 2. Domain & hosting
- ⚠ **Which domain is the website?** The site currently uses **innovative-bpo.com**, but the company email uses **innovativewsbpo.com**.
- ⚠ **Hosting account owner:** we recommend a company **Vercel** account (free or Pro plan). Someone needs to create it with a company email, or give access.
- ⚠ **Domain registrar / DNS access** (GoDaddy, Namecheap, Cloudflare, etc.) to point the domain to the new website at launch.

## 3. Contact details
- ✓ **WhatsApp number:** +1 (516) 965-0805. Used by all WhatsApp buttons and shown in the footer and the form emails.
- ✓ **Head-office address:** 32 El-Nozha, Al Golf, Nasr City, Cairo Governorate 11757, Egypt (opens Google Maps). Only the Egypt office is listed.
- ✓ **USA and India:** kept as they are ("Global presence: USA · India"), no addresses.
- ✓ **Social links:** Facebook, Instagram and LinkedIn.

## 4. Legal pages
- ✓ **Privacy Policy** and **Terms of Service** updated to Salma Amr's final versions (December 2026), word for word. Her notes for confirmation were checked:
  - "Form submissions are delivered by email and are not stored on the website": confirmed (the forms only send emails; nothing is saved).
  - Cookies section: confirmed (banner with Accept / Decline, Google Analytics loads only after Accept, "Cookie settings" in the footer). This text appears once a Google Analytics ID is set; without one, the page says no analytics cookies are used.
- ✓ **Consent checkboxes** added to both forms (required, unticked by default, linking to the Privacy Policy), checked by the website server as well. The emails to the marketing and HR teams record the consent.
- ✓ **Data retention:** consultation requests **24 months**, job applications/CVs **6 months after the recruitment decision**.
- **Last updated date:** set to the publication date at launch (`LEGAL.updated` in `lib/site.ts`, currently "December 2026").

## 5. Content
- ✓ **Photos received** from the photographer (December 2026) and placed across the website; each photo is used once. No stock photos are used.
- ✓ **Careers page:** application form only, no vacancies listed (confirmed).
- ✓ **HIPAA compliance and ISO 27001:** mentioned on the website; certificates are not displayed (confirmed).
- ✓ **Additional services:** none to add at the moment (confirmed).
- **Website content document:** the team's review is in progress; changes will be applied once it is sent.

## 6. Analytics & search (see `LAUNCH-SETUP.md`)
- **Do we want Google Analytics?** If yes, the **Measurement ID (`G-…`)** from a company Google account. A cookie banner is shown automatically.
- **Who will own Google Search Console / Bing Webmaster Tools** (company Google account + someone with DNS access to verify the domain right after launch).
