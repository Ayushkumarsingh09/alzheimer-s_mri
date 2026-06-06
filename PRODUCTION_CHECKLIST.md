# Production Deployment Checklist — prompthatke.com

## Pre-Build

- [ ] Copy `frontend/.env.production.example` → `frontend/.env.production`
- [ ] Set `VITE_API_URL=https://api.prompthatke.com`
- [ ] Copy `backend/.env.production.example` → backend production env
- [ ] Set `GEMINI_API_KEY` on backend
- [ ] Set `CORS_ORIGIN=https://prompthatke.com,https://www.prompthatke.com`

## Build

```bash
cd frontend && npm run build
```

Verify `frontend/dist/` contains:
- [ ] index.html (prompthatke.com references)
- [ ] sitemap.xml
- [ ] robots.txt
- [ ] ads.txt
- [ ] site.webmanifest
- [ ] .htaccess

## DNS (Hostinger hPanel)

- [ ] A record `@` → hosting IP
- [ ] CNAME `www` → prompthatke.com or Vercel
- [ ] CNAME `api` → Render/VPS hostname
- [ ] MX records for email (contact, support, admin)

## SSL

- [ ] HTTPS active on prompthatke.com
- [ ] HTTPS active on api.prompthatke.com
- [ ] HTTP → HTTPS redirect working
- [ ] www → non-www redirect working
- [ ] year2026.online → prompthatke.com 301 redirect (if applicable)

## Post-Deploy Verification

- [ ] https://prompthatke.com loads
- [ ] https://prompthatke.com/sitemap.xml accessible
- [ ] https://prompthatke.com/robots.txt accessible
- [ ] https://prompthatke.com/ads.txt accessible
- [ ] https://api.prompthatke.com/api/health returns JSON success
- [ ] MRI upload and analysis works end-to-end
- [ ] All footer links work (14 pages)
- [ ] Cookie banner appears and stores preference
- [ ] No console CORS errors

## SEO

- [ ] Google Search Console property added
- [ ] Sitemap submitted
- [ ] Rich Results Test passed for FAQ page
- [ ] PageSpeed Insights run

## AdSense (After Approval)

- [ ] Update ads.txt with publisher ID
- [ ] Set VITE_ADSENSE_CLIENT and rebuild
- [ ] Verify ads load only after cookie consent

## Domain Migration (from year2026.online)

- [ ] Old domain 301 redirects configured
- [ ] Search Console URL change requested
- [ ] New sitemap submitted
