# Hostinger Deployment — prompthatke.com

Connect your **Alzheimer Detection** app to `prompthatke.com` using Hostinger for DNS and hosting.

> **Domain migration:** If migrating from `year2026.online`, 301 redirects are configured in `.htaccess` and `vercel.json`.

## Recommended Setup

| Service  | URL                           | Host                    |
| -------- | ----------------------------- | ----------------------- |
| Frontend | `https://prompthatke.com`     | Hostinger or Vercel     |
| Backend  | `https://api.prompthatke.com` | Render or Hostinger VPS |

---

## Environment Variables Checklist

### Frontend (set before `npm run build`)

| Variable | Value | Required |
| -------- | ----- | -------- |
| `VITE_API_URL` | `https://api.prompthatke.com` | Yes |
| `VITE_ADSENSE_CLIENT` | `ca-pub-XXXXXXXXXXXXXXXX` | After AdSense approval |

### Backend

| Variable | Value | Required |
| -------- | ----- | -------- |
| `NODE_ENV` | `production` | Yes |
| `GEMINI_API_KEY` | Your Gemini API key | Yes |
| `GEMINI_MODEL` | `gemini-2.5-flash` | Yes |
| `CORS_ORIGIN` | `https://prompthatke.com,https://www.prompthatke.com` | Yes |
| `PORT` | `5000` | Yes |
| `RATE_LIMIT_MAX_REQUESTS` | `20` | Recommended |

### Email (configure in Hostinger hPanel)

| Address | Purpose |
| ------- | ------- |
| `contact@prompthatke.com` | General inquiries |
| `support@prompthatke.com` | Technical support |
| `admin@prompthatke.com` | Administration |

---

## Option A — Hostinger DNS + Vercel + Render (Recommended)

### Step 1: Deploy Backend on Render

1. Push code to GitHub.
2. [render.com](https://render.com) → **New Web Service** → Root Directory: `backend`.
3. Build: `npm install` | Start: `npm start`
4. Environment variables (see checklist above).
5. Note URL: e.g. `https://alzheimer-detection-api.onrender.com`.

### Step 2: Deploy Frontend on Vercel

1. [vercel.com](https://vercel.com) → Import → Root Directory: `frontend`.
2. Set `VITE_API_URL=https://api.prompthatke.com`.
3. Deploy.

### Step 3: DNS Records in Hostinger hPanel

Log in to [Hostinger hPanel](https://hpanel.hostinger.com) → **Domains** → **prompthatke.com** → **DNS records**.

#### Frontend

| Type  | Name  | Value                  | TTL  |
| ----- | ----- | ---------------------- | ---- |
| A     | `@`   | `76.76.21.21`          | 3600 |
| CNAME | `www` | `cname.vercel-dns.com` | 3600 |

> Use values shown in Vercel dashboard after adding the domain.

#### Backend API

| Type  | Name  | Value                            | TTL  |
| ----- | ----- | -------------------------------- | ---- |
| CNAME | `api` | `your-service-name.onrender.com` | 3600 |

### Step 4: Custom Domains

**Vercel:** Add `prompthatke.com` and `www.prompthatke.com`  
**Render:** Add `api.prompthatke.com`

### Step 5: SSL Checklist

- [ ] Vercel SSL active for `prompthatke.com`
- [ ] Render SSL active for `api.prompthatke.com`
- [ ] Do not enable conflicting SSL in Hostinger for CNAME-delegated subdomains
- [ ] Verify HTTPS redirect works (no mixed content)

### Step 6: Domain Migration from year2026.online

If retiring the old domain:

1. Add 301 redirect at old host (included in this project's configs).
2. Update Google Search Console: add `prompthatke.com`, submit new sitemap.
3. Request URL change in Search Console if applicable.

---

## Option B — Full Hostinger Hosting

### Frontend (Shared Hosting — public_html)

```bash
cd frontend
cp .env.production.example .env.production
# Edit: VITE_API_URL=https://api.prompthatke.com
npm run build
```

1. hPanel → **File Manager** → `public_html`
2. Upload all contents of `frontend/dist/` (includes `.htaccess`, `sitemap.xml`, `robots.txt`, `ads.txt`).
3. Enable **Free SSL** for `prompthatke.com`.

### Backend (Hostinger VPS)

1. Ubuntu 22.04 VPS with Node.js 18+, PM2, Nginx, Certbot.
2. Clone repo to `/var/www/alzheimer-api/backend`.
3. Set `.env` with production variables.
4. Nginx reverse proxy for `api.prompthatke.com` → `localhost:5000`.
5. `certbot --nginx -d api.prompthatke.com`

### DNS for Option B

| Type  | Name  | Value               | TTL  |
| ----- | ----- | ------------------- | ---- |
| A     | `@`   | Hostinger/VPS IP    | 3600 |
| A     | `api` | VPS IP              | 3600 |
| CNAME | `www` | `prompthatke.com`   | 3600 |

---

## Verify Deployment

1. **Frontend:** https://prompthatke.com
2. **Sitemap:** https://prompthatke.com/sitemap.xml
3. **Robots:** https://prompthatke.com/robots.txt
4. **ads.txt:** https://prompthatke.com/ads.txt
5. **API health:** https://api.prompthatke.com/api/health
6. **Full test:** Upload MRI on `/analyze`

---

## SEO Post-Deployment

1. Submit sitemap in [Google Search Console](https://search.google.com/search-console)
2. Verify `robots.txt` and canonical URLs
3. Test structured data with [Rich Results Test](https://search.google.com/test/rich-results)
4. Run PageSpeed Insights for Core Web Vitals

---

## AdSense Post-Deployment

1. Add site in [Google AdSense](https://www.google.com/adsense)
2. Update `frontend/public/ads.txt` with your publisher ID
3. Set `VITE_ADSENSE_CLIENT` in production env and rebuild
4. Ensure Privacy, Terms, Cookie, About, Contact pages are live

---

## Troubleshooting

| Issue | Fix |
| ----- | --- |
| DNS not resolving | Wait 1–24 hrs; `ipconfig /flushdns` |
| CORS error | Set `CORS_ORIGIN` to exact frontend URL with `https://` |
| 404 on refresh | Ensure `.htaccess` is in `public_html` |
| Old domain still indexed | Submit new sitemap; set 301 redirects |
| API timeout | Render free tier cold start — wait ~30s |

---

## Production Checklist

- [ ] Backend `/api/health` returns success
- [ ] `GEMINI_API_KEY` configured
- [ ] `CORS_ORIGIN` includes `https://prompthatke.com`
- [ ] `VITE_API_URL=https://api.prompthatke.com` before build
- [ ] DNS records for `@`, `www`, `api`
- [ ] SSL on frontend and API
- [ ] Email MX records for contact/support/admin@
- [ ] Sitemap submitted to Search Console
- [ ] ads.txt updated after AdSense approval
