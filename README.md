# ZS Tech — agency website

Websites, apps and systems that work. A fast React site for ZS Tech, a digital
studio in Hyderabad building websites, business apps, extensions, custom
software, social media and SEO for small businesses.

## Stack

- **Frontend:** React 18 + Vite, hand-written CSS (no UI framework)
- **Content:** `backend/data/siteData.js` — one shared source of truth
- **Optional API:** Express (`backend/`) with a Netlify/Vercel wrapper

The frontend imports the site content directly and renders it synchronously, so
the site is fully static and instant on GitHub Pages. No data fetch, no
preloader.

## Structure

```
frontend/
  index.html              fonts, meta, favicon, JSON-LD
  src/
    App.jsx               router + page composition
    index.css             design system + all styles
    components/           Navbar, Hero, Marquee, Services, Systems, AutomationFlow, Work…
    pages/                Home, service, location, about and 404 routes
    data/pages.js         service/location/about content and route metadata
    lib/usePageSeo.js     per-route title, description and canonical updates
    context/              toast notifications
  scripts/generate-seo.mjs  static route HTML, meta, schema and sitemap
  public/                 robots.txt, llms.txt, llms-full.txt, sitemap.xml
backend/
  data/siteData.js        services, systems, projects, social plans, testimonials, contact
  routes/                 GET /api/data, POST /api/contact (optional)
```

## SEO, AEO & GEO

- Dedicated service, location and about pages are generated at build time with
  unique titles, descriptions, canonicals and static fallback content.
- JSON-LD covers `ProfessionalService`/`LocalBusiness`, `WebSite`, `WebPage`,
  `Service`, `FAQPage`, `BreadcrumbList`, `AboutPage` and founder `Person`.
- `robots.txt` allows search and AI crawlers, including GPTBot, OAI-SearchBot,
  PerplexityBot and ClaudeBot.
- `llms.txt` and `llms-full.txt` give answer engines a concise and detailed
  reference for ZS Tech.
- `sitemap.xml` is regenerated on every build from the route list.

## Commands

```bash
npm install       # install workspaces
npm run dev       # frontend + optional API
npm run dev:web   # frontend only, http://localhost:5173
npm run build     # production build → frontend/dist
npm run preview   # preview the built site
```

## Deployment

GitHub Pages deploys automatically on every push to `main` via
`.github/workflows/deploy.yml` (builds `frontend/dist`).

The site is served on the custom domain **zstech.space** (see
`frontend/public/CNAME`). DNS lives at Spaceship:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `zeeshanshaikh95.github.io` |

Remove the old Spaceship parking A records. In the repository, Pages →
Custom domain is `zstech.space` with **Enforce HTTPS** enabled.
`robots.txt` and `sitemap.xml` in `frontend/public` point at the domain.

## Notes

- The contact form opens WhatsApp with the message pre-filled, so enquiries
  work without a server. The email address is always available as a fallback.
- `POST /api/contact` on the Express backend exists for non-static hosting but
  is not required by the site.
