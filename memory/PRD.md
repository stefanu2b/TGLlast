# The Good Lead - Website Redesign PRD

## Project Overview
Complete visual and UX redesign of thegoodlead.us - a digital agency website targeting businesses in Westchester County, NY.

## Core Requirements
- **Design**: Dark theme (primary: deep black, accent: #FFDE59), Apple-inspired
- **SEO**: Static pre-rendered HTML for all 18 pages
- **Email**: Resend API sends form submissions to contact@thegoodlead.us

## Completed Features

### Phase 1-2: Core Redesign + SEO
- [x] Homepage, Services, Portfolio, Contact, Blog, Terms pages
- [x] react-helmet-async, Google Tag Manager, OpenGraph, favicons

### Phase 3: Niche Landing Pages
- [x] 6 landing pages with authentic copywriting
- [x] Lead capture forms, CTAs, trust indicators

### Phase 4: Technical SEO
- [x] Static HTML generation (18 pages via seo_generator.py)
- [x] sitemap.xml, robots.txt, JSON-LD

### Phase 5: Enhancements (Feb 2026)
- [x] Resend email integration (contact@thegoodlead.us as sender)
- [x] Industries dropdown in header navigation
- [x] Portfolio section: "Our Latest Websites" (generic)
- [x] Emergent badge removed
- [x] Blog duplicate articles bug fixed
- [x] Deployment guide rewritten for new architecture

### Phase 6: Blog CMS (Feb 2026)
- [x] Complete blog admin panel with password protection (/admin/blog)
- [x] Full CRUD for blog posts and categories
- [x] Server-side static generation (SSG) for blog posts (blog_ssg.py)
- [x] Post scheduling with apscheduler + Resend email notifications
- [x] Custom meta title and meta description fields for SEO
- [x] Marketing trackers (Meta Pixel, Google Ads, Google Analytics)

### Bug Fixes (Feb 2026)
- [x] Fixed blog page infinite spinner - removed erroneous POST /api/seed/blog call from BlogPages.js
- [x] Updated deployment guide (GUIDE_DEPLOIEMENT_PLESK.md) with best practices for file permissions and deployment

## API Endpoints
- `POST /api/contact` - Contact form -> DB + email
- `POST /api/landing-lead` - Landing page form -> DB + email
- `GET /api/blog` - List published posts
- `POST/PUT/DELETE /api/blog/{id}` - Blog CRUD
- `GET/POST/DELETE /api/categories/{id}` - Category CRUD
- `POST /api/admin/verify` - Admin password verification
- `POST /api/blog/regenerate-all` - Regenerate all blog HTML files

## Environment Variables (Backend .env)
- `MONGO_URL` - MongoDB Atlas connection string
- `DB_NAME` - Database name (thegoodlead_db)
- `CORS_ORIGINS` - Allowed origins
- `RESEND_API_KEY` - Resend API key
- `CONTACT_EMAIL` - Recipient email
- `SENDER_EMAIL` - Sender email (verified domain)

## Credentials
- Blog Admin: /admin/blog - Password: Ann@2501!!

## Future Enhancements (Backlog)
- [ ] Case studies page
- [ ] Client testimonials video
- [ ] Live chat widget
- [ ] Newsletter signup
- [ ] Multi-language support
- [ ] Refactor server.py (monolith -> modular routes/models/services)
- [ ] Refactor NicheLandingPages.js (split data/presentation)
- [ ] Upgrade blog admin auth (proper user model + JWT)
