# RAM TECH — Enterprise Corporate Website

**Tagline:** *Engineering Technology. Empowering Businesses.*  
**Country:** Uganda | **Market Scope:** Uganda, Africa & International Clients

An enterprise-grade, responsive, static corporate website engineered for **RAM TECH**, a multidisciplinary technology solutions provider delivering custom software engineering, business management systems (SaaS/ERP/CRM), IT infrastructure & networking, cybersecurity, CCTV surveillance, biometric access control, cloud computing, AI automation, and digital transformation consulting.

### Page and Card Images

Page headers and service, industry, portfolio, and insight cards use local WebP images in `public/images/`. The asset choices and their alternative text are centralized in `src/config/imagery.ts`. Products use the supplied image previews in `public/previews/`, with clearly labelled illustrative data and product availability.

To change a photo, replace its full-size and `-small` WebP files, or update its entry in `imagery.ts`. The shared `EditorialImage` components provide responsive image selection, lazy loading for cards, image failure handling, and decorative page backgrounds. Overlay and crop styles are in `src/index.css`.

`public/images/image-sources.json` records the photo sources and the built-in Image Generation prompt for the digital architecture hero. Stock photos illustrate capabilities and sectors; they do not represent RAM TECH employees, clients, or completed projects. No external photo requests are needed when visitors browse the site.

The optional `scripts/prepare-images.py` downloads missing stock assets. To encode a replacement generated hero, install Pillow into `.image-tools` and pass `--hero-source` with the new image path. These tools are not needed to run or build the website.

### Supplied Product and Project Previews

Original screenshots are stored in `public/previews/`, with display metadata in `src/data/providedPreviews.ts`. Each of the 12 products has a matching preview, including Petro for RAM Fuel and Thunders HC for RAM Sports. The 13-image Portfolio preview gallery also includes GuestFlow. Supplied names and currencies are retained. Clicking a screenshot opens the original image in a new tab. Product availability and live application links remain controlled by `productsData.ts` and `siteConfig.ts`.

---

## 1. Architecture & Technical Stack

- **Frontend Framework:** React 19 + TypeScript
- **Build Tool:** Vite with React HTML pre-rendering at build time; no production Node server required.
- **Styling & Design System:** Tailwind CSS v4 + Configurable CSS Custom Properties (`src/index.css`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` accessibility compliance)
- **Iconography:** Lucide React (`src/components/ui/DynamicIcon.tsx`)
- **SEO & Structured Data:** Dynamic page titles, canonical URLs, Open Graph tags, `public/sitemap.xml`, `public/robots.txt`, and dynamic Schema.org JSON-LD (`Organization`, `Service`, `TechArticle`, `BreadcrumbList` via `src/utils/seoManager.ts`)
- **Security model:** No custom backend, database or account system in this marketing website. Dependencies, hosting and external form processing still require security and privacy controls. Public form identifiers are not private server credentials.

---

## 2. Local Installation & Development Instructions

### Prerequisites
- Node.js `v22.12+` (Node 24 LTS recommended)
- `npm`

### Commands
```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build production-ready static bundle (outputs to dist/)
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 3. Centralized Content Modification Guide

All corporate identity, services, software products, solutions, industries, portfolio blueprints, articles, and FAQs are stored in centralized, strongly-typed configuration files so you never have to hunt through UI components to update content:

| File Path | Purpose |
| :--- | :--- |
| `src/config/siteConfig.ts` | Company profile, Mission, Vision, 8 Core Values, Target Customers, Domain & Subdomains, Contact details (`isConfigured` toggle), Social links, Form endpoints, Approved Vacancies, and Verified Testimonials. |
| `src/data/servicesData.ts` | All 13 service domains and sub-capabilities. Set `isPublished: true/false` on any service to control publication. |
| `src/data/productsData.ts` | All 12 RAM TECH SaaS products (`RAM CRM`, `RAM ERP`, `RAM Property`, `RAM Fuel`, `RAM School`, `RAM SMS`, `RAM POS`, `RAM Inventory`, `RAM HR`, `RAM Analytics`, `RAM Automation`, `RAM Sports`), including status badges (`Available`, `Beta`, `In Development`, `Coming Soon`) and interactive dashboard preview data. |
| `src/data/solutionsData.ts` | Cross-domain enterprise architecture blueprints. |
| `src/data/industriesData.ts` | Challenge-to-solution mappings across all 14 industry verticals. |
| `src/data/portfolioData.ts` | Filterable portfolio projects across 10 categories with explicit `[DEMONSTRATION ARCHITECTURE]` / `[REFERENCE BLUEPRINT]` classifications. |
| `src/data/technologiesData.ts` | Categorized technology stack distinguishing `Core Production Stack` from `Active Exploration & R&D`. |
| `src/data/insightsData.ts` | Full-length technical articles across 9 categories. |
| `src/data/faqsData.ts` | Categorized frequently asked questions. |

### Adjusting Brand Colors to Match Official Logo Updates
Open `src/index.css` and edit the `:root` CSS variables (`--ram-midnight`, `--ram-deep-black`, `--ram-electric-blue`, `--ram-cyan`, etc.) or `brandColors` in `src/config/siteConfig.ts`.

---

## 4. Form Configuration (Web3Forms / Forminit / Formspree)

Forms operate without a custom backend or database. The Contact page prepares an email/WhatsApp draft when no delivery endpoint is connected. It only reports receipt after a configured provider accepts a submission. Other integration forms require their corresponding provider endpoints.

### Web3Forms: selected provider

1. Request an access key for **ramathanmugi@gmail.com** at [Web3Forms](https://web3forms.com/#start), then complete the verification instructions in that mailbox.
2. Paste the issued public key into `formEndpoints.web3FormsAccessKey` in `src/config/siteConfig.ts`. The selected provider is `web3forms`.
3. Leave `generalContactEndpoint`, `quotationEndpoint`, `consultationEndpoint`, and `productDemoEndpoint` empty. Once a valid access key is present, all four use `https://api.web3forms.com/submit`, with a distinct inquiry type and email subject.
4. Test in the browser and verify the message arrives in the receiving mailbox. A response is accepted only when the API returns an HTTP success and JSON `success: true`. Until a key is connected, visitors can still prepare email/WhatsApp drafts.

Web3Forms access keys are designed for browser-side use; they are not mailbox passwords. No Gmail password or private API token is needed. Careers and newsletter submissions remain opt-in: set their endpoint to `https://api.web3forms.com/submit` to enable them with the same key. Newsletter submissions record requests; they do not create a mailing-list delivery service.

Setup: [installation](https://docs.web3forms.com/getting-started/installation), [API reference](https://docs.web3forms.com/getting-started/api-reference).

### Optional Forminit integration

1. Create one form in the [Forminit dashboard](https://app.forminit.com/) and select **Public** authentication mode. The free plan currently includes one form and 100 submissions per month; check [current pricing](https://forminit.com/pricing/) before relying on a quota.
2. Configure and publish an **email notification** step in the form's Workflow, addressed to RAM TECH's company email. Storing a submission and delivering an email notification are separate steps.
3. Copy the public Form ID or `https://forminit.com/f/...` endpoint into `formEndpoints.forminitFormId` in `src/config/siteConfig.ts`. Keep `provider: 'forminit'`. No private API key belongs in this static website.
4. Leave the four contact endpoint fields empty to use the same form for general inquiries, quotes, consultations, and product demos. Each submission has an `inquiry_type` field so its purpose is clear. Individual contact endpoints override the shared ID when specified.
5. Test with a controlled inquiry and verify both the stored submission and the notification workflow in Forminit. Until a valid ID is configured, the Contact page keeps its email/WhatsApp draft flow.

The integration uses Forminit's documented JSON blocks API directly, with no client SDK dependency. Name and email use its sender block. Local-format telephone numbers are retained as text; valid international telephone numbers are also attached to the sender. Success is shown only for an accepted response with a stored submission identifier. Rate-limit, unavailable-form, and validation errors preserve the inquiry and offer direct contact alternatives.

Careers and newsletter endpoints remain opt-in: explicitly set their endpoint fields if you want those requests sent to the same Forminit form. The monthly allowance then covers those submissions too. A newsletter request records interest; this site does not operate a mailing-list delivery service.

### Alternative providers

To use Formspree or Web3Forms instead:
1. Create a free or enterprise form endpoint on **[Formspree](https://formspree.io/)** or **[Web3Forms](https://web3forms.com/)**.
2. Open `src/config/siteConfig.ts` and populate `formEndpoints`:
   ```ts
   formEndpoints: {
     provider: 'formspree',
     generalContactEndpoint: 'https://formspree.io/f/YOUR_GENERAL_FORM_ID',
     quotationEndpoint: 'https://formspree.io/f/YOUR_QUOTATION_FORM_ID',
     consultationEndpoint: 'https://formspree.io/f/YOUR_CONSULTATION_FORM_ID',
     productDemoEndpoint: 'https://formspree.io/f/YOUR_DEMO_FORM_ID',
     careersExpressionEndpoint: 'https://formspree.io/f/YOUR_CAREERS_FORM_ID',
     newsletterEndpoint: 'https://formspree.io/f/YOUR_NEWSLETTER_FORM_ID',
     web3FormsAccessKey: '', // Optional if using Web3Forms
   }
   ```
3. During `npm run dev`, you can review endpoint configuration through **System Config & Endpoints** in the footer. The inspector and its entry points are excluded from the production experience. These edits affect only the current development session; update `src/config/siteConfig.ts` to persist an approved configuration. Use a test destination when verifying provider delivery.

### Careers intake availability

The careers expression-of-interest form appears only when `careersExpressionEndpoint` resolves to a configured provider. While it is unavailable, visitors see an upfront notice and can email a careers question or use the Contact page. No applicant details are collected by a disabled form. The approved-vacancy list remains independent of provider setup.

### Keyboard access

The skip link focuses the main content without changing the current route or its query parameters. Company Profile and the development-only configuration inspector share a native modal dialog with initial focus, contained Tab/Shift+Tab navigation, Escape dismissal, background blocking, scroll locking and focus restoration.

---

## 5. Contact Channels & Floating WhatsApp Activation

Company-supplied email and telephone/WhatsApp details are configured in `src/config/siteConfig.ts`. Office address, map, and business hours remain blank until supplied.

The Contact page uses a configured form endpoint when available. Without an endpoint, it prepares a reviewable inquiry with links to the visitor's email app and WhatsApp, plus a copy option. Preparing or opening a draft does not send it; the visitor must send it from their chosen app. Automatic web-form delivery still requires a real provider endpoint.

To update verified contact details:
1. Open `src/config/siteConfig.ts`.
2. Set `contact.isConfigured = true`.
3. Fill in `email`, `phone`, `whatsappNumber` (in E.164 digits, e.g., `'256700000000'`), and `officeAddress`.
4. Once enabled, the Contact page details, Footer contact block, and Floating WhatsApp button appear automatically.

---

## 6. Domain & Subdomain Product Integration

The website supports any future RAM TECH primary domain (`primaryDomain` in `src/config/siteConfig.ts`) and configurable product subdomains:
- `crm.[domain]`
- `property.[domain]`
- `fuel.[domain]`
- `school.[domain]`
- `sms.[domain]`
- `demo.[domain]`
- `support.[domain]`

**Conditional Launch Buttons:**  
A product's **"Launch Application"** button only renders when a real URL is provided in `siteConfig.domain.subdomains` (with `isLive: true`) or `customLaunchUrl` in `src/data/productsData.ts`.

---

## 7. Static Deployment Guide

The build output (`dist/`) contains a pre-rendered `index.html` for each of 58 pages, shared hashed assets, a generated `sitemap.xml`, and a dedicated `404.html`. Only deploy `dist/`; `output/prerender/` is build-time tooling, not a production server.

- Clean routes such as `/products/ram-crm` serve that page's HTML, canonical URL, Open Graph/Twitter image metadata and JSON-LD before JavaScript runs.
- The shared registry in `src/data/pageRoutes.ts` controls publishable routes and metadata. Draft legal pages are accessible but `noindex` and excluded from the sitemap until approved.
- Existing `/#/products/...` bookmarks migrate in the browser with their query strings and section anchors retained. New links use the clean paths. Modified clicks/open-in-new-tab still use ordinary browser navigation.
- Production forms cannot submit until their handlers are ready. Visitors without JavaScript receive direct email/telephone alternatives.
- `npm run build` runs TypeScript, creates the client and pre-rendered pages, then runs the Node regression checks. `npm run test:site` rechecks an existing build. `npm run preview` starts a local static server with actual HTTP 404 responses.

Configure the selected host to serve each route's directory `index.html` and return `404.html` with status 404 for unknown URLs. **Do not add the former SPA catch-all that rewrites every request to the homepage.** Page-route fallback would reintroduce incorrect initial content and soft 404s. Serve hashed assets with long immutable caching; HTML should revalidate. Confirm HTTPS, redirects, security headers and the configured production domain on the actual host before launch.

- **Cloudflare Pages / Netlify / Vercel:** Connect your Git repository, set Build Command to `npm run build`, and Publish Directory to `dist`.
- **Standard Nginx / Apache / cPanel Shared Hosting:** Upload the contents of `dist/` to the domain root. Map extensionless page requests to their directory index and configure `404.html` as the error document. For Nginx, use `try_files $uri $uri/index.html =404;` with `error_page 404 /404.html;`; confirm the complete server configuration with the host administrator.

Root-domain hosting is the current supported base. Changing `siteConfig.domain.primaryDomain` and rebuilding updates generated canonical/social URLs, the sitemap and `robots.txt`. The local development/preview server is not the production hosting service.

### Search visibility after launch

Search metadata is centralized in `src/data/pageRoutes.ts`. Product search titles describe each product's purpose and retain development/planned labels; shorter portfolio and article search titles leave the full visible headings intact. The shared SEO renderer includes linked `Organization`, `WebSite`, `WebPage`, breadcrumb, service and article structured data. No ratings, pricing, customer results, or local office address are invented.

After Cloudflare publishes the latest GitHub commit, verify that `https://ramtechsoln.com`, its clean page URLs, `/robots.txt` and `/sitemap.xml` are publicly reachable. Confirm that unknown URLs return HTTP 404 and that `www` redirects to the canonical apex while preserving path and query. Verify a `ramtechsoln.com` domain property in Google Search Console using the actual supplied DNS verification record, submit `https://ramtechsoln.com/sitemap.xml`, and inspect the homepage plus representative service/product URLs. Verification and submission require the owner's Google account; neither is performed by a source-code build. Search engines control crawling, indexing and ranking.

### Cloudflare deployment: ramtechsoln.com

The configured production origin is **https://ramtechsoln.com**. `wrangler.jsonc` prepares an assets-only Workers deployment named `ram-tech-site`, with custom domains for the apex and `www`. Clean directory-index pages are served without trailing slashes, and missing assets use `404.html` with HTTP 404. The `workers.dev` alias is disabled. This file contains no account credential.

After reviewing the build, use the Cloudflare dashboard to connect this repository to a Workers project, with build command `npm run build` and deploy command `npx wrangler deploy`. Alternatively, an owner can run `npx wrangler login`, followed by the build and deployment command locally. These are launch instructions; the repository configuration alone does not create hosting or change DNS.

The deploying Cloudflare account must contain the active `ramtechsoln.com` zone. Inspect existing DNS records first; do not remove unrelated mail, verification or service records. Review custom-domain conflicts rather than overwriting an existing website. Cloudflare custom domains manage the required DNS association and certificates after attachment. Verify both hostnames, HTTPS, clean product URLs, unknown-page status and form delivery after deployment.

Use a Cloudflare zone Redirect Rule to redirect `www.ramtechsoln.com` to `ramtechsoln.com`, retaining path and query. Workers Static Assets `_redirects` does not support domain-level rules, so there is intentionally no host-redirect rule in this repository. The website canonical URLs already use the apex.

`public/_headers` supplies framing/object/base restrictions, MIME/referrer/permissions headers and immutable caching for hashed `/assets/` files. It leaves HTML revalidation to Cloudflare's default. The full script/source CSP, HSTS and actual live response headers remain deployment verification work; these prepared rules have not been tested on a live Cloudflare project.

References: [Static Assets](https://developers.cloudflare.com/workers/static-assets/), [HTML routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/), [custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [headers](https://developers.cloudflare.com/workers/static-assets/headers/) and [redirect limitations](https://developers.cloudflare.com/workers/static-assets/redirects/).
