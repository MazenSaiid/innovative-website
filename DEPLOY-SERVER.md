# Server Deployment Guide

The website is a Next.js (Node.js) app. It has no database: the consultation and job application forms are sent by email through Google Workspace.

Repository: `https://github.com/MazenSaiid/innovative-website` (public)

## 1. Requirements

- **Node.js 20.9+** (22 LTS recommended) and npm
- Linux server recommended, at least 1 GB RAM
- Outbound access to `smtp.gmail.com` on port **465** (for the forms)
- Nginx (or IIS on Windows) for the domain and HTTPS

## 2. Install

```bash
git clone https://github.com/MazenSaiid/innovative-website.git
cd innovative-website
cp .env.example .env.local
npm ci
```

## 3. Settings (`.env.local`)

Most values are already filled in `.env.example`. Check these:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The site's address (test address now, `https://innovative-bpo.com` at launch) |
| `SMTP_USER` | `no-reply@innovativewsbpo.com` |
| `SMTP_PASS` | Google **App password** for no-reply@ (shared privately by Mazen) |
| `MARKETING_EMAIL` | `marketing@innovativewsbpo.com` (consultation requests) |
| `HR_EMAIL` | `jobs@innovativewsbpo.com` (job applications with CVs) |
| `PREVIEW_NOINDEX` | `1` while testing, to keep the test site out of Google. Remove at launch. |

Passwords are never stored in the repository. Settings starting with `NEXT_PUBLIC_` are built into the pages, so rebuild after changing them.

## 4. Build and run

```bash
npm run build
sudo npm install -g pm2
pm2 start npm --name innovative-website -- start -- -p 3000
pm2 save
pm2 startup        # run the command it prints, so the site starts after a reboot
```

The site now runs on port 3000. Logs: `pm2 logs innovative-website`.

## 5. Nginx and HTTPS

```nginx
server {
    server_name test.innovative-bpo.com;      # real domain at launch
    client_max_body_size 10m;                 # CV uploads (up to 5 MB)

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Then add HTTPS: `sudo certbot --nginx -d test.innovative-bpo.com`

**Both settings matter:** without `client_max_body_size` CV uploads fail, and without `X-Forwarded-For` the forms' spam protection treats every visitor as one person and starts blocking everyone after 5 submissions.

## 6. Test

- [ ] All pages open, including each service page
- [ ] Consultation form reaches marketing@ and the visitor gets a confirmation
- [ ] Job form reaches jobs@ with the CV attached and the applicant gets a confirmation
- [ ] Neither form sends without the consent checkbox
- [ ] Sent emails appear in no-reply@'s Sent folder
- [ ] Social icons, WhatsApp and the Google Maps link work

## 7. Update

```bash
git pull && npm ci && npm run build && pm2 restart innovative-website
```

## 8. Go live

1. In `.env.local`: set `NEXT_PUBLIC_SITE_URL=https://innovative-bpo.com` and remove `PREVIEW_NOINDEX`.
2. Rebuild and restart (section 7).
3. Point the domain's DNS to the server and issue the certificate for `innovative-bpo.com` and `www`.
4. Submit `https://innovative-bpo.com/sitemap.xml` in Google Search Console.

Only the website DNS records change; company email is not affected.

## Troubleshooting

| Problem | Fix |
|---|---|
| Form says "temporarily unavailable" | An email setting is missing or `SMTP_PASS` is empty. Fix `.env.local`, then restart. |
| Form says it could not send | Wrong App password (no spaces), or port 465 is blocked. Check `pm2 logs`. |
| CV upload fails | Add `client_max_body_size 10m` to Nginx. |
