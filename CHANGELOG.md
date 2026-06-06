# Changelog — Domain Migration & AdSense Readiness

**Date:** June 6, 2026  
**Migration:** year2026.online → prompthatke.com

---

## Phase 1: Domain Migration

- Updated `SITE_DOMAIN`, `SITE_URL`, `API_DOMAIN`, `API_URL` in constants
- Replaced all email references: contact@, support@, admin@prompthatke.com
- Updated `index.html` canonical, OG, Twitter meta tags
- Updated `public/sitemap.xml` (13 URLs)
- Updated `public/robots.txt`
- Updated `.env.production.example` files (frontend + backend)
- Added 301 redirect rules for year2026.online in `vercel.json` and `.htaccess`
- Rewrote `DEPLOYMENT_HOSTINGER.md` for prompthatke.com

## Phase 2: SEO Optimization

- Created `src/utils/seo.js` — page metadata and JSON-LD builders
- Created `src/components/SeoHead.jsx` — dynamic meta tag management
- Created `src/components/StructuredData.jsx` — JSON-LD injection
- Created `src/components/PageSeo.jsx` — combined SEO wrapper
- Added per-page SEO to all 14 routes
- Created `public/site.webmanifest`
- Optimized Vite build (code splitting, minification)
- Added security/cache headers in vercel.json and .htaccess
- Added compression rules in .htaccess

## Phase 3: AdSense Readiness

- Enhanced cookie banner with Google Consent Mode v2 (`src/utils/consent.js`)
- AdSense script gated behind user consent
- Updated `public/ads.txt` with instructions
- All 7 required policy pages verified and linked in footer
- Added 404 page with internal navigation links

## Phase 4: Medical Content Compliance

- Updated medical disclaimer text across site
- Added AI disclaimer constant and usage in Disclaimer, Author, Research pages
- Research references section with authoritative external links
- Transparency and data privacy statements on Research page

## Phase 5: E-E-A-T

- New pages: `/mission`, `/team`, `/author`, `/research`
- Founder, team, expertise, and methodology sections
- Footer and navbar updated with trust links

## Phase 6: Security

- Frontend: CSP, HSTS, Referrer-Policy, Permissions-Policy, X-Frame-Options
- Backend: Helmet CSP, HSTS in production, trust proxy
- HTTPS enforcement in .htaccess

## Phase 7: Deployment

- Production build generated in `frontend/dist/`
- Created `PRODUCTION_CHECKLIST.md`
- Updated `DEPLOYMENT_HOSTINGER.md`

## Phase 8: Audit

- Created `ADSENSE_AUDIT.md` with full pre-launch scores

---

## Files Created

| File |
| ---- |
| `frontend/src/utils/seo.js` |
| `frontend/src/utils/consent.js` |
| `frontend/src/components/SeoHead.jsx` |
| `frontend/src/components/StructuredData.jsx` |
| `frontend/src/components/PageSeo.jsx` |
| `frontend/src/pages/MissionPage.jsx` |
| `frontend/src/pages/TeamPage.jsx` |
| `frontend/src/pages/AuthorPage.jsx` |
| `frontend/src/pages/ResearchPage.jsx` |
| `frontend/src/pages/NotFoundPage.jsx` |
| `frontend/public/site.webmanifest` |
| `frontend/public/.htaccess` |
| `DEPLOYMENT_HOSTINGER.md` (rewritten) |
| `PRODUCTION_CHECKLIST.md` |
| `ADSENSE_AUDIT.md` |
| `CHANGELOG.md` |

## Files Updated

| File |
| ---- |
| `frontend/src/utils/constants.js` |
| `frontend/src/App.jsx` |
| `frontend/src/components/Footer.jsx` |
| `frontend/src/components/Navbar.jsx` |
| `frontend/src/components/CookieConsent.jsx` |
| `frontend/src/pages/HomePage.jsx` |
| `frontend/src/pages/AnalysisPage.jsx` |
| `frontend/src/pages/ResultsPage.jsx` |
| `frontend/src/pages/AboutPage.jsx` |
| `frontend/src/pages/FAQPage.jsx` |
| `frontend/src/pages/ContactPage.jsx` |
| `frontend/src/pages/DisclaimerPage.jsx` |
| `frontend/src/pages/PrivacyPage.jsx` |
| `frontend/src/pages/TermsPage.jsx` |
| `frontend/src/pages/CookiePage.jsx` |
| `frontend/index.html` |
| `frontend/public/sitemap.xml` |
| `frontend/public/robots.txt` |
| `frontend/public/ads.txt` |
| `frontend/vercel.json` |
| `frontend/.htaccess` |
| `frontend/vite.config.js` |
| `frontend/.env.production.example` |
| `backend/server.js` |
| `backend/.env.production.example` |
