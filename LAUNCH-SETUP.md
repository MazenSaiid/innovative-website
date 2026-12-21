# Launch setup: Google Analytics, Search Console & Bing

Two short setups. Both are free. Use a **company** account (not a personal one) so the company keeps ownership.

---

## A. Google Analytics 4 (visitor statistics), about 10 minutes

**Who:** anyone with a company Google account (e.g. marketing).

1. Go to **https://analytics.google.com** and sign in with the company Google account.
2. Click **Start measuring** (or **Admin > Create > Property**).
3. Property name: `Innovative Work Solutions website`; time zone: **Egypt**; currency: **USD** (or EGP).
4. Fill in the business details, then choose **Web** as the platform.
5. Website URL: the live domain (e.g. `https://innovative-bpo.com`); stream name: `Website`. Click **Create stream**.
6. Copy the **Measurement ID**. It looks like **`G-XXXXXXXXXX`**.
7. Send the Measurement ID to the developer. It is added as `NEXT_PUBLIC_GA_ID` in the hosting settings (Vercel > Settings > Environment Variables), and then the site is redeployed.
8. Add colleagues: **Admin > Property access management > +** (Viewer for reporting, Editor for marketing).

**What happens on the website:** once the ID is set, a cookie banner appears. Analytics only starts after a visitor clicks **Accept** (GDPR-friendly). Visitors can change their choice any time via **Cookie settings** in the footer.

**Recommended:** in GA, mark form submissions as key events so you can see how many consultation requests and applications the site generates (the developer can add these events).

---

## B. Google Search Console & Bing Webmaster Tools (get the site into search results)

**When:** right after the new website is live on its final domain.
**Who:** someone with a company Google account **and** someone with access to the domain's DNS settings (IT / whoever manages the domain registrar).

### Google Search Console
1. Go to **https://search.google.com/search-console** and sign in with the company Google account.
2. Click **Add property** and choose **Domain**. Enter the domain only, e.g. `innovative-bpo.com`.
3. Google shows a **TXT record** (`google-site-verification=…`).
4. IT adds this TXT record in the domain's DNS settings (at the registrar or Cloudflare).
5. Back in Search Console, click **Verify** (DNS changes can take from a few minutes up to 24 hours).
6. Open **Sitemaps** and submit: `sitemap.xml` (full URL: `https://innovative-bpo.com/sitemap.xml`).
7. Open **URL inspection**, paste the home page URL and click **Request indexing**. Repeat for `/services` and `/contact`.
8. Add colleagues: **Settings > Users and permissions > Add user**.

### Bing Webmaster Tools (also feeds Yahoo and DuckDuckGo)
1. Go to **https://www.bing.com/webmasters** and sign in with a Microsoft account (or Google account).
2. Choose **Import from Google Search Console**, allow access, and select the site. Verification and the sitemap are imported automatically.
3. If you skip the import: add the site manually, verify with the DNS record Bing provides, then submit the sitemap under **Sitemaps**.

### After 1–2 weeks
- Search Console > **Pages**: confirm all pages show as **Indexed**.
- Search Console > **Performance**: see which searches bring visitors.
- Check **Enhancements** for FAQ / breadcrumb rich results.
- Create a **Google Business Profile** for the head office (32 El-Nozha, Al Golf, Nasr City) (https://business.google.com) so the company appears in Google Maps and local results.
