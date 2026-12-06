# RAM TECH website audit

**Audit date:** 6 December 2026, Africa/Nairobi  
**Repository:** `C:\Users\Ramadhan\Documents\ChatGPT\RAM TECH`  
**Scope:** Corporate marketing website, its source, build, local assets, routes, forms, accessibility, content and deployment preparation.  
**Decision:** Keep the current brand and working functionality; complete the launch gates below before calling the website production-ready.  
**Readiness score: 60/100.** This is an engineering assessment against the rubric below, not a Lighthouse score, certification, penetration-test result or measurement of the underlying SaaS products.

## Implementation progress — Phase 1, 6 December 2026

The audit below is the original baseline. Following approval to begin work, these changes have been implemented and checked:

| Finding | Current status | Verification |
| --- | --- | --- |
| F03 — skip navigation | Fixed | Enter focuses `main-content` without changing the page or dropping the RAM Sports inquiry query. |
| F04 — modal keyboard access | Fixed for tested behavior | Shared native dialog blocks the background, sets initial focus, wraps Tab/Shift+Tab, handles Escape, locks background scrolling and restores focus. Both dialogs tested; profile also checked on mobile and in production. Broader screen-reader conformance remains under F28. |
| F05 — WhatsApp CTA contrast | Fixed | White on `#047857` is 5.48:1; hover `#065F46` is 7.68:1. Both pass normal-text AA contrast. |
| F06 — unavailable careers intake | Resolved with upfront alternative | Disabled intake renders no applicant form or inputs; a clear notice and careers email link appear before any data collection. Configured intake code is retained. Live applications have not been enabled. |
| F09 — public configuration UI | Fixed for production | Inspector component is excluded from the production bundle; production Home, About and Careers show no inspector entry points. Development retains the session-only tool. |

Final TypeScript and production build passed. Captured production browser warnings/errors were empty in the verification flows. The existing development server remains running; the temporary production preview was stopped after checks. Evidence: `output/audit/phase-1-checks.json`.

**Still open:** F07 real provider/mailbox delivery verification, F08 owner/legal policy review, F14 actual product capability evidence and the remaining roadmap. No live inquiry, application or subscription was sent during these fixes. The original 60/100 score is retained as the baseline until a broader reassessment; it has not been relabelled as a new score.

## Implementation progress — clean URLs and SEO, 6 December 2026

- **F01:** Clean path routing and build-time React pre-rendering now produce actual HTML for all 58 pages. The static output needs no production Node runtime. Old hash bookmarks migrate in the browser, retaining query fields and section anchors.
- **F02:** The generated sitemap includes all 54 indexable routes. The four draft legal pages remain accessible with `noindex` and are intentionally excluded.
- **F12:** Server and client share page metadata, clean canonical/OG URLs, real supplied image metadata, Twitter cards and JSON-LD. Article metadata uses the article type and canonical mainEntityOfPage. No publication/update date or company proof was fabricated.
- **F13:** Unknown service/product/portfolio/article/legal paths resolve to the common not-found page with fresh metadata and `noindex`. The supplied local static preview returns actual HTTP 404 responses; the chosen production host still needs its error-document configuration verified.
- **F17:** Destination controls were converted to clean anchors; ordinary clicks use history navigation, while modified clicks retain native browser behavior. Navbar, footer, breadcrumb and content links are crawlable. Disclosure and action controls remain buttons.
- **F19 (partial):** Build now includes TypeScript and 62 Node regression checks covering legacy/query routing, all pre-rendered documents, metadata, internal links/assets, sitemap coverage and HTTP responses. CI/provider setup remains a future operational task.
- **F11 (partial):** JavaScript/CSS now use shared hashed files instead of being duplicated inline in every document. Initial JavaScript remains large and still triggers Vite's chunk-size warning; code splitting and mobile performance measurements remain open.
- **F22 (partial):** README now documents the supported Node baseline, current screenshot catalogue, prerendered build and clean-route hosting requirements. The static preview is local verification only, not a production hosting recommendation.

Browser verification covers direct product loading/hydration, demo-context navigation, Back, legacy hash migration, native Ctrl-click and mobile navigation. An existing mobile-menu/header overlap found during this pass was corrected by measuring header height. Static HTML keeps form submissions disabled until the JavaScript handlers are ready, with no-JavaScript contact alternatives. Actual production DNS/TLS/headers/indexing and live mailbox delivery are still unverified. See `output/audit/phase-2-checks.json` for the final recorded checks; the original audit below remains a historical baseline.

## Production domain preparation — 6 December 2026

The owner supplied **ramtechsoln.com** and confirmed no Cloudflare hosting project exists yet. The configured origin is now `https://ramtechsoln.com`; all 58 pages have been rebuilt with that origin. Sitemap and robots output are generated from the same configuration. Historical audit examples below retain the former placeholder domain.

`wrangler.jsonc` prepares Cloudflare Workers Static Assets with apex/`www` custom domains, clean paths and 404-page handling. `public/_headers` prepares basic framing/MIME/referrer/permissions controls and hashed-asset caching. A zone-level `www` redirect, account/zone access, live DNS/TLS, actual edge headers and live form receipt still need launch-time verification. No hosting project was created, deployment performed or DNS record changed during this preparation. The account owner has not been asked to share a password or private token.

TypeScript, production pre-rendering and **63 automated checks passed**, including the new domain/configuration agreement check. This validates local artifacts; it is not a Wrangler deployment validation or proof that the site is live. Details and owner deployment commands are in README's Cloudflare section. Evidence: `output/audit/domain-setup-checks.json`.

## Executive summary

RAM TECH has a functional and visually recognizable foundation. The midnight, blue and cyan identity, circular company logo, clearer homepage, grouped services, product previews, direct contact channels and contextual inquiry flows give visitors a useful starting point. All 58 defined page routes rendered during browser smoke testing. All 12 products have dedicated pages and correctly mapped image previews; RAM Sports uses the Thunders HC website image. All 59 public assets returned successfully from the production preview. TypeScript and the production build passed. A live-registry npm audit returned zero known vulnerabilities in the installed dependency graph.

The main weaknesses are discoverability, accessibility, incomplete commercial workflows and inconsistent depth of presentation. Hash routing is used throughout the application and sitemap. The skip link actually navigates to the 404 page. Both dialogs leave keyboard focus behind their overlays. The careers form collects information before revealing that submission is unavailable. The legal pages remain explicit draft templates. Product copy includes detailed capabilities that cannot be established from this marketing-only repository. The preview library totals approximately 20 MB and uses full-size PNGs in cards.

Do not respond with a wholesale visual rebuild or a custom backend simply because this is an audit. Preserve the working React components, brand, service grouping, status-aware calls to action and provider safeguards. Address the verified defects first, establish truthful product evidence and a production hosting baseline, then refine the remaining older page templates.

No P0 vulnerability was verified. The public Web3Forms access identifier is not a mailbox password or a private server credential. Public configuration controls are a production UX and trust problem; they do not give a visitor persistent control over other visitors' sessions.

**Changes made for this audit:** this report and evidence files under `output/audit/`; the existing production output was rebuilt. No application source, website configuration, product capability, dependency or visual design was changed. No inquiry, career application, subscription, email or social post was sent externally. The existing development preview remains available.

## Method, evidence and limits

### What was checked

| Check | Result and evidence |
| --- | --- |
| Source inventory | 54 TypeScript/TSX/CSS files, approximately 12,249 lines; application, utility, shared component and data architecture inspected. `output/audit/source-inventory.json` |
| Routes | Browser smoke-tested all 58 defined routes: 14 top-level/legal pages, 13 services, 12 products, 10 portfolio details, 9 articles. Each rendered one main H1. |
| Link destinations | Collected 123 distinct rendered anchor hrefs across the route sweep. All `#/...` page destinations matched known routes after removing query strings/anchors. `#main-content` was separately tested and is defective. This is destination validation, not a claim that every link was clicked. |
| Local assets | 59/59 public files returned HTTP 200 from the built preview; no failed completed images in the route smoke sample. Lazy images outside the viewport were not all decoded by the browser. |
| Data references | Solution service/product references and article related-slug references resolved. All 12 products have a matching preview. `output/audit/content-checks.json` |
| TypeScript | `node node_modules/typescript/bin/tsc --noEmit` passed. |
| Production build | `npm run build` passed: 2,657 modules transformed; Vite reported 856.45 kB HTML / 245.78 kB gzip. |
| Dependency advisories | `npm audit --offline=false --prefer-online --json` returned zero known vulnerabilities. `output/audit/npm-audit-online.json` |
| Dependency freshness | Live `npm outdated --offline=false --prefer-online --json`; version gaps documented separately. `output/audit/npm-outdated-online.json` |
| Form helper checks | 12 offline assertions passed for contact/newsletter endpoint selection, disabled careers, rejection of conflicting Web3Forms endpoints and strict provider success/failure parsing. These are helper checks, not delivery tests. |
| Responsive sampling | 33 route/viewport combinations, listed below; no document horizontal overflow or sampled in-flow element overflow was detected. |
| Console | Captured production-preview warning/error log was empty in the tested production flows. This is not a guarantee about every browser, network failure or future submission. |
| Production HTTP | Built preview at port 4173 served HTML and public assets. Unknown clean paths returned the SPA HTML with HTTP 200, illustrating the current fallback limitation. `output/audit/production-checks.json` |

### Interactive checks

- Mobile navigation opened, expanded the services submenu and closed with Escape. Desktop Services navigation opened and closed; a service FAQ expanded.
- Product search found RAM Sports, showed the no-results state for an unmatched query and restored all 12 products. The sports card navigated to its detail page and retained the Thunders HC preview.
- Article search for `backup` showed the relevant backup article. The Portfolio Websites filter selected Thunders HC and the website blueprint. The Education industry filter selected Education.
- The Education CTA preserved `Education Sector Solution` in the consultation form. A direct RAM Sports inquiry selected RAM Sports and displayed interest-registration wording rather than promising an available product demo.
- Contact empty submission was blocked by required fields. Newsletter rejected an invalid/missing email and then missing consent. No valid live submission was sent.
- Careers was tested with local dummy values against its known disabled endpoint. It displayed an internal endpoint/configuration error instead of accepting the application.
- Company Profile opened and its text brief download event occurred. Actual print/PDF pagination was not tested. Both modal focus defects and configuration-modal Escape failure were reproduced.
- Skip-link and unknown-route behavior were explicitly tested; see F03 and F13.

### Verification boundaries

This is an extensive source and local-browser audit, not an exhaustive state-space test. Every defined page was smoke-tested; every button, hover state, external destination, browser combination and failure mode was not individually exercised. Static handlers and destinations supplement the interactive sample. In particular:

- No production hostname ownership, DNS, TLS, CDN, WAF, actual response headers, uptime or Search Console account was verified.
- No mailbox access was used. Web3Forms acceptance, email receipt, spam-folder handling, quota behavior and domain restrictions remain untested end to end.
- The actual CRM/ERP/HR/etc. applications, their databases and their APIs are absent. Product authentication, authorization, payroll correctness, integration behavior and advertised feature implementation cannot be audited here.
- WCAG 2.2 AA conformance was not established. No full screen-reader test, exhaustive contrast scan, text-spacing/400% zoom review or complete target-spacing assessment was performed.
- The browser's read-only environment did not expose the performance timing API. No Lighthouse installation was added and no CrUX/real-user dataset was available. No LCP, INP, CLS, TBT or performance score is invented below.
- Responsive checks used browser viewport overrides, not physical iOS/Android devices. Device-specific behavior, browser zoom and slow-network conditions need a further test pass.
- Legal content is evaluated for completeness and accuracy of the technical description, not certified for legal compliance.

## Architecture and current strengths

### Existing structure

| Layer | Current implementation | Assessment |
| --- | --- | --- |
| Runtime | React 19.2.6, TypeScript 5.9.3 | Appropriate for this scope; strict TypeScript checks pass. |
| Tooling | Vite 7.3.7, React plugin, Tailwind CSS 4.1.17 | Build works. Supported Node baseline must be documented accurately. |
| Delivery | `vite-plugin-singlefile`; JavaScript and CSS inlined into `dist/index.html` | Convenient portable artifact, but weak independent caching and route loading. |
| Routing | Handwritten hash parser and route switch in `src/App.tsx` | Simple and serviceable locally; SEO, anchors, errors and focus need work. |
| State | Component state and a session-only `siteConfig` in App | No database/authentication requirement for the marketing site. Public config editor is not a production admin system. |
| Content | Typed objects in `src/data/` and company settings in `src/config/` | Useful separation; some duplicate long/short representations and stale unused datasets remain. |
| Components | Shared branding, breadcrumbs, marketing actions, image components, product cards and detail templates | Good reuse; preserve these rather than replacing everything. |
| Forms | Direct provider JSON requests; Web3Forms selected; optional other providers | Contact/newsletter require explicit provider acceptance before success. No custom backend is necessary solely to keep this behavior. |
| Animation | Framer Motion route transitions plus CSS transitions | Subtle in normal use; reduced-motion support is incomplete for JavaScript motion. |
| SEO | Client-managed title, description, canonical, Organization/Service/TechArticle/BreadcrumbList JSON-LD | Valuable baseline, but hash URLs and empty initial HTML prevent a strong implementation. |
| Imagery | Local responsive WebP editorial photos; original product/project PNG/JPEG previews | Good source centralization and lazy loading; screenshots need responsive derivatives. |

### Strengths to retain

1. Distinctive RAM TECH branding with a real company-supplied logo; no need to introduce another visual identity.
2. Clearer homepage and service pages describe practical business outcomes and next steps.
3. Status-aware product actions distinguish Available/Beta from In Development/Coming Soon.
4. Product previews are labelled illustrative; portfolio blueprints are explicitly classified rather than represented as proven client outcomes.
5. Contact fields have labels, meaningful limits, consent, validation, request cancellation/timeout and direct contact alternatives.
6. Email, telephone and WhatsApp are configured from supplied business contact information. Unverified office address and business hours are not fabricated.
7. Editorial images have responsive source selection and failure handling; screenshots have intrinsic dimensions and full-size links.
8. No invented customer testimonial entries or approved vacancies are populated. Launch buttons are guarded and no product subdomain is currently marked live.
9. No private-key signature was found by the limited source/public-file pattern scan; no `dangerouslySetInnerHTML` or `eval` execution path was found in application source. This is not a complete secret or penetration scan.

## Readiness score and priority definitions

| Area | Earned | Maximum | Reason |
| --- | ---: | ---: | --- |
| Architecture and maintainability | 7 | 10 | Typed and reusable; manual router, duplicated content and missing release checks. |
| UI/UX and responsive design | 11 | 15 | Recognizable brand and responsive layouts; older dense templates and uneven typography. |
| Product/service content and trust | 9 | 15 | Dedicated pages and clear services; product FAQ/integration/use-case gaps and unverified claims. |
| Functional reliability | 11 | 15 | Routes, filters and contextual inquiries work; careers unavailable and delivery not verified. |
| Performance preparation | 5 | 10 | Build and lazy loading work; large card assets and monolithic bundle; CWV unmeasured. |
| SEO/discoverability | 3 | 10 | Dynamic metadata exists; hash architecture, thin sitemap and missing social images. |
| Security, privacy and operations | 9 | 15 | No known npm advisories; conservative forms; draft legal pages and hosting controls unverified. |
| Accessibility | 5 | 10 | Landmarks/labels/focus CSS exist; verified skip, modal and button-contrast failures. |
| **Total** | **60** | **100** | A useful development baseline; not yet a production acceptance result. |

- **P0 — Critical:** immediate compromise, major data exposure or complete business outage. None verified.
- **P1 — High:** materially affects primary access, lead capture, trust or production acceptance; resolve before commercial launch.
- **P2 — Medium:** meaningful quality, reliability, discoverability or maintainability improvement.
- **P3 — Low:** cleanup or refinement with lower immediate customer impact.

Effort below is an estimate for one engineer familiar with this repository, excluding external approvals, production access and unprovided product evidence. One engineering day means approximately eight hours. Overlapping fixes should be planned together; estimates should not simply be added.

## Findings and recommended solutions

### F01 — P1: Hash-based pages undermine organic discovery

**Location:** `src/App.tsx:39–102`; `src/utils/seoManager.ts:60`; `index.html`; `public/sitemap.xml`.  
**Evidence — verified:** all non-home page canonicals use `https://ramtech.ug/#/...`; initial production HTML contains an empty React root. Clean `/products/ram-crm` is served the same app shell, but App reads the hash rather than `location.pathname`. Google advises against fragments for loading different page content.  
**Business impact:** product and service pages cannot rely on independent crawling, indexing or social previews; valuable Uganda/East Africa search opportunities are weakened.  
**Recommendation:** choose clean path routing with static prerendered pages as the default for this marketing site. Keep React where it supports filters/forms. Generate page metadata and readable content at build time; add host rewrites and deliberate compatibility handling for existing hash links. Full server rendering is optional, not automatically required.  
**Effort:** 2–4 days, plus host configuration and regression testing.

### F02 — P2: Sitemap covers only 10 entries and uses fragment URLs

**Location:** `public/sitemap.xml`; `public/robots.txt`; route/content datasets.  
**Evidence — verified:** sitemap has 10 locations, 9 with fragments; none of the 44 product/service/portfolio/article detail routes is listed. Legal pages are also absent, although not every legal page needs indexing.  
**Business impact:** weak discovery and manual sitemap drift as content changes.  
**Recommendation:** generate the sitemap from the publishable route manifest after F01, use real canonical URLs and intentional indexing policy. Keep robots aligned to the verified production domain. Do not merely add more fragment entries.  
**Effort:** 2–4 hours after route migration.

### F03 — P1: Skip link sends keyboard users to the 404 page

**Location:** `src/App.tsx:389` and `parseRouteString`.  
**Evidence — verified in browser:** pressing Enter on “Skip to main content” changes the URL to `#main-content`; the router interprets it as `/main-content` and renders “404 — Page Not Found.” Focus remains on BODY.  
**Business impact:** the primary bypass-navigation accessibility feature is broken site-wide.  
**Recommendation:** make the skip control focus the existing main landmark without changing the application route. Make its target programmatically focusable and account for the sticky header. Include a keyboard regression test.  
**Effort:** 1–2 hours.

### F04 — P1: Dialogs do not manage keyboard focus

**Location:** `src/components/layout/ConfigInspectorModal.tsx:21–48`; `CompanyProfileModal.tsx:19–73`; App modal mounting.  
**Evidence — verified:** both use `aria-modal="true"`, but opening either leaves `document.activeElement` outside the dialog. No focus trap, background inertness or restoration lifecycle exists in source. Escape did not close the configuration dialog.  
**Business impact:** keyboard/screen-reader users can interact with content behind a modal and lose their place.  
**Recommendation:** implement initial focus, a contained tab sequence, Escape handling, background inertness/scroll locking and focus restoration to the opener. Use a native dialog or a small established accessible abstraction only if necessary. Test opening from both header/footer and mobile.  
**Effort:** 4–8 hours for both dialogs and checks.

### F05 — P1: Contact WhatsApp button fails normal-text contrast

**Location:** `src/pages/ContactPage.tsx`, “Chat on WhatsApp” link near line 161.  
**Evidence — verified rendered CSS and calculated:** white 14px, weight-600 text on Tailwind's computed `oklch(0.596 0.145 163.225)` background gives approximately **3.67:1** contrast, below the **4.5:1** normal-text AA requirement. This text does not meet the large-text size exception. Calculation is in `output/audit/content-checks.json`.  
**Business impact:** a primary contact channel is harder to read, especially on mobile and for low-vision visitors.  
**Recommendation:** darken the button background or choose a validated foreground/background pair; check default, hover and focus states and other green controls.  
**Effort:** 1–2 hours, including a focused contrast review. This finding is not an assertion that all site colors fail.

### F06 — P1: Careers submission is unavailable after visitors fill the form

**Location:** `src/config/siteConfig.ts:205`; `src/pages/CareersPage.tsx:56–63`.  
**Evidence — verified:** `careersExpressionEndpoint` is empty. A completed local dummy submission showed a message naming `siteConfig.formEndpoints.careersExpressionEndpoint` and asking the visitor to configure a provider, plus a configuration-inspector action. No application was delivered.  
**Business impact:** lost applicants and trust; a visitor spends time filling a form that cannot submit.  
**Recommendation:** either enable and verify the chosen intake provider or disclose that intake is closed before rendering the form and offer a suitable approved alternative. Do not expose developer repair instructions to applicants. Keep the approved-vacancy list honest.  
**Effort:** 1–3 hours plus an approved delivery test.

### F07 — P1: Live form delivery is an unverified launch gate

**Location:** `src/utils/formSubmission.ts`; `src/pages/ContactPage.tsx`; `src/components/layout/Footer.tsx`; Web3Forms account/mailbox configuration.  
**Evidence — source verified, delivery untested:** four contact journeys and newsletter resolve to the official Web3Forms submission endpoint. Strict `success: true` parsing, contact/newsletter timeouts and consent exist. No accepted live submission or mailbox receipt was tested during this audit.  
**Business impact:** the primary lead channel could fail due to provider activation, quota, spam filtering or mailbox configuration despite correct local code. This is a verification gap, not a verified delivery failure.  
**Recommendation:** perform a controlled, clearly labelled test with an approved destination. Confirm provider response and mailbox receipt for each distinct inquiry type and newsletter, then exercise rejection, timeout and duplicate-submit behavior without spamming the live mailbox. Record owner, quota and recovery procedure.  
**Effort:** 1–2 hours plus mailbox/provider access.

### F08 — P1: Legal pages are still draft templates

**Location:** `src/pages/LegalPage.tsx:14–175`.  
**Evidence — verified:** published UI says “LEGAL DRAFT — REQUIRES REVIEW BEFORE PUBLICATION”; policy dates are February 2025 draft templates. Privacy copy names possible providers rather than the actual selected processing arrangement. It lacks a concrete retention schedule, operational rights/contact procedure and completed organizational details. Google Fonts also introduces third-party requests worth documenting.  
**Business impact:** consent links lead to unfinished governance content; avoidable buyer uncertainty and unresolved data-handling obligations.  
**Recommendation:** have the owner and qualified reviewer approve policies reflecting Web3Forms, mailbox handling, fonts, hosting and actual retention/deletion processes. Publish accurate update dates and a real privacy contact. Describe accessibility as a target until tested, not a certification.  
**Effort:** 4–8 engineering/content hours; external review time separate. No legal compliance conclusion is made here.

### F09 — P1: Development configuration controls are public-facing

**Location:** footer “System Config & Endpoints”; `Navbar.tsx`; `ConfigInspectorModal.tsx`; `App.tsx` session config state.  
**Evidence — verified:** any visitor can open the inspector and change endpoint/contact/subdomain values for their current session. Older pages also advertise the inspector in the announcement bar. Changes are in React state and are not saved to a server.  
**Business impact:** the site looks unfinished, customers see internal implementation details and session edits can confuse contact behavior.  
**Recommendation:** exclude the inspector from production builds, or move it to an explicit local development tool. If persistent administration is eventually required, scope and secure that as a separate feature.  
**Effort:** 2–4 hours. **Security distinction:** not evidence of a persistent administrative takeover or cross-user write vulnerability; the public provider identifier is not secret.

### F10 — P1: Product cards request full-size screenshots

**Location:** `src/components/ui/ScreenshotPreview.tsx:12–23`; `public/previews/`; product/home/portfolio cards.  
**Evidence — verified:** the same original file is used for both cards and full-size viewing, with no `srcSet` or thumbnail path. New PNGs range approximately 1.78–2.20 MB; preview assets total **20,081,305 bytes**. Lazy loading reduces initial requests but not each image's transfer when approached.  
**Business impact:** expensive browsing on mobile data and slow connections; a visually rich catalogue can become a long download.  
**Recommendation:** preserve originals for full-size links; generate compact WebP/AVIF card and medium detail derivatives, supply accurate `srcSet`/`sizes`, and keep lazy loading and intrinsic dimensions. Start with a measured card target of roughly 60–150 KB when visual quality permits.  
**Effort:** 4–8 hours. Do not raster-edit or replace the user's original artwork unnecessarily.

### F11 — P2: Entire website is in one inlined bundle

**Location:** `vite.config.ts:6–13`; eager imports in `src/App.tsx`; `dist/index.html`.  
**Evidence — verified:** approximately 801 KB of JavaScript and 52 KB of CSS are inline in an 856,447-byte HTML document; gzip is 245,779 bytes. All page modules and most content are imported eagerly.  
**Business impact:** an initial visitor downloads/parses code for pages they have not requested; HTML/code cannot be cached or invalidated independently.  
**Recommendation:** retain an optional single-file export if useful, but use a standard hashed-asset production build with route-level loading/prerendering and host compression/caching. Measure mobile effects before adding optimization libraries.  
**Effort:** 1–2 days; coordinate with F01.

### F12 — P2: Social metadata and search snippets need completion

**Location:** `index.html`; `src/utils/seoManager.ts:27–61`; title branches in `App.tsx`.  
**Evidence — verified:** `og:image`, `twitter:image` and `og:url` are absent. The fixed enterprise suffix plus long product/service taglines produces very long titles. Service templates can duplicate “Services” in titles. Article metadata remains `og:type=website`. Schema is client-injected; article schema has no image/dateModified/mainEntityOfPage.  
**Business impact:** inconsistent or missing social cards and less focused search snippets.  
**Recommendation:** create an approved branded social image; produce concise per-route titles/descriptions, canonical URL and page-type metadata at build time. Add accurate article properties and validate generated schema. Do not add fake reviews, prices, addresses or ratings for rich results.  
**Effort:** 4–8 hours after route/metadata architecture is selected.

### F13 — P2: Missing-page behavior is inconsistent

**Location:** route/SEO switches in `src/App.tsx:142–277,302–382`; detail-page not-found branches; static hosting configuration.  
**Evidence — verified:** navigating from RAM CRM to `/services/audit-missing-page` shows “Service not found.” while retaining RAM CRM's title. Unknown legal slugs render the Privacy Policy under an invalid legal title. Generic 404 retains `index, follow`. The local production fallback returns HTTP 200 for unknown clean paths.  
**Business impact:** confusing shared links and soft-404/indexing signals.  
**Recommendation:** resolve routes once to a typed route result shared by rendering and metadata. Render one proper not-found state, reset metadata and apply an intentional `noindex` policy. Configure real 404 responses where the host/prerender architecture permits.  
**Effort:** 3–6 hours, plus host work alongside F01.

### F14 — P1: Product claims need evidence from actual systems

**Location:** `src/data/productsData.ts`; `ProductDetailPage.tsx`; older corporate/insight copy.  
**Evidence — verified content, capabilities unverified:** marketing data includes offline/POS behavior, payment/integration promises, biometric linkage, statutory payroll and other detailed features. For example RAM HR describes a configured Ugandan payroll engine around line 407. This repository contains no corresponding application implementation, payroll tests or product acceptance records. All seven configured product subdomains are non-live/empty.  
**Business impact:** a buyer can mistake a marketing specification or illustrative interface for proven, deployable capability.  
**Recommendation:** create an owner-approved capability matrix per product: demonstrated now, configurable now, planned, and not supported. Link each claim to actual product evidence or a reviewed delivery scope. Retain availability labels without treating them as audit proof. Qualify payroll/compliance claims until separately validated. Do not invent capabilities to fill page sections.  
**Effort:** 2–5 days of owner/product review and content work; underlying system validation is separate.

### F15 — P2: Product landing pages omit decision-making sections

**Location:** `src/pages/ProductDetailPage.tsx`; `ProductItem` in `src/data/productsData.ts`.  
**Evidence — verified:** overview, audience, benefits, features, image preview, availability and CTA exist for all products. Dedicated structured use cases, integration/limitations sections and product FAQs are absent from the shared template and data model. Some integration mentions are buried in feature strings.  
**Business impact:** buyers cannot readily judge fit, migration needs or implementation scope before contacting RAM TECH.  
**Recommendation:** extend the shared template with verified use cases, clearly scoped integrations, prerequisites, onboarding/support and 3–5 substantive product questions. Show planned/unknown items honestly or omit them. Request evidence under F14 before populating these sections.  
**Effort:** 1–2 days template work, then approximately 1–2 hours per product with supplied facts.

### F16 — P2: Older pages are denser and less readable than refreshed pages

**Location:** `AboutPage.tsx`, `SolutionsPage.tsx`, `IndustriesPage.tsx`, `InsightsOverviewPage.tsx`, `PortfolioDetailPage.tsx`, `CareersPage.tsx`, product detail metadata.  
**Evidence — verified source and viewport samples:** older pages use repeated uppercase code labels, numerous 10–12px labels/body snippets, long abstract headlines and dense bordered cards. About had 23 sampled paragraphs/buttons/links below 14px at phone size. Product details retain decorative “FEATURE 01” numbering. Header announcements change tone between refreshed and older routes.  
**Business impact:** inconsistent perceived quality and extra cognitive effort for a first-time business customer.  
**Recommendation:** standardize body text around 16px, important labels around 14px and reserve 12–13px for secondary metadata. Use shorter outcome-led headings, fewer repeated boxes and codes, consistent section spacing and shared page headers. Preserve midnight/cyan/blue branding and intentional light sections. Small text alone is a readability finding, not a standalone WCAG failure.  
**Effort:** 2–4 days across older templates.

### F17 — P2: Navigation often uses buttons instead of links

**Location:** `Navbar.tsx`; `Footer.tsx`; `Breadcrumbs.tsx`; related product/article cards and portfolio wrappers.  
**Evidence — verified:** many destinations use `button` plus `onNavigate`, and portfolio examples use clickable `div role="button"`. They work on activation but do not expose normal href behavior.  
**Business impact:** weaker crawlable link graph, no natural open-in-new-tab/copy-link behavior and inconsistent assistive-technology semantics.  
**Recommendation:** use real anchors for navigation and buttons for state changes, preserving existing routes during migration. Add `aria-current="page"` to the active primary destination. Keep disclosure triggers as buttons.  
**Effort:** 4–8 hours plus navigation regressions.

### F18 — P2: Reduced-motion handling does not cover JavaScript movement

**Location:** `src/index.css:256`; `App.tsx:403–410`; smooth scroll calls in App and FloatingActions.  
**Evidence — source verified:** a CSS reduced-motion query exists, but Framer Motion translates route content through JavaScript without `useReducedMotion`/MotionConfig. Programmatic scroll calls explicitly request smooth scrolling. OS reduced-motion behavior was not directly emulated.  
**Business impact:** preferences may not be fully respected even though the accessibility statement implies automatic support.  
**Recommendation:** use the motion library's reduced-motion support and choose instant scrolling when the user requests it. Keep normal transitions short; avoid adding decorative motion.  
**Effort:** 2–4 hours plus preference testing.

### F19 — P2: No repeatable regression/CI gate is defined

**Location:** `package.json`; repository root; route/form architecture.  
**Evidence — verified:** scripts define only dev/build/preview. No test suite, typecheck script, CI workflow or automated route/accessibility acceptance task is present. Passing `npm run build` alone does not run `tsc --noEmit`. Audit helper assertions were ad hoc, not a maintained suite.  
**Business impact:** basic regressions such as the skip-link bug can reach a release unnoticed.  
**Recommendation:** add a small useful test set: route/error resolution, skip navigation, both dialogs, primary inquiry validation/provider failure, contextual CTAs, product filters and missing assets. Add explicit typecheck/build CI. Introduce a test dependency only when needed for these meaningful flows; avoid tests that merely duplicate JSX.  
**Effort:** 1–2 days initially.

### F20 — P1: Production security and delivery controls are not specified or verified

**Location:** repository hosting instructions, `vite.config.ts`, `index.html`, selected future host.  
**Evidence — repository verified, production untested:** no deployment header policy or host-specific configuration exists. The local Vite preview lacks CSP/HSTS/frame/referrer/permissions headers, which is not evidence that a future production host will lack them. The build includes inline scripts/styles and external fonts that a CSP must account for.  
**Business impact:** a deployment could omit baseline transport, framing and content restrictions or break forms/fonts when restrictive headers are added without testing.  
**Recommendation:** select and verify the real domain/host. Specify HTTPS/redirects, HSTS only after HTTPS readiness, a tested CSP, `frame-ancestors`, `X-Content-Type-Options`, Referrer-Policy and minimal Permissions-Policy. Allow only necessary form and font origins; consider self-hosted fonts. Establish cache/rollback/404 behavior. Never deploy the Vite development server as the public production service.  
**Effort:** 4–8 hours plus host/DNS access. Not a verified remote exploit finding.

### F21 — P2: Runtime recovery and operational monitoring are absent

**Location:** `src/main.tsx`; `App.tsx`; deployment documentation.  
**Evidence — verified:** no React error boundary, production error reporting, uptime/lead-delivery monitor or release/runbook ownership is defined. No custom backend logging is required for a static site, but browser crashes and provider failures remain possible.  
**Business impact:** blank-page or inquiry failures may only be discovered when a customer complains.  
**Recommendation:** add a useful error fallback with direct contact options, privacy-conscious error reporting if approved, synthetic page/asset checks and a provider/mailbox review process. Monitor technical health first; add conversion analytics only with an intentional data policy.  
**Effort:** 4–8 hours initially, plus owner process.

### F22 — P2: Documentation and release prerequisites have drifted

**Location:** `README.md`; `package.json`; repository root.  
**Evidence — verified:** README recommends Node 18+/20+, but installed Vite requires `^20.19.0 || >=22.12.0`. README still describes four supplied previews although 13 now exist, and describes products as generated interface concepts rather than the current image cards. “Zero attack surface” overstates the security of a static frontend with dependencies and external forms. No `.git` directory or CI setup exists in this supplied checkout.  
**Business impact:** avoidable setup failures and misleading handover expectations; release reproducibility depends on manual practices.  
**Recommendation:** document the supported Node version, `npm ci`, typecheck/build, current previews, actual form activation status and a truthful security model. Establish source/version ownership and rollback artifacts; Git can be added where the owner's workflow needs it. The missing local `.git` directory does not prove that no backup exists elsewhere.  
**Effort:** 2–4 hours for docs; release workflow separately under F19/F20.

### F23 — P3: Unused content/helpers and duplicate representations increase drift

**Location:** `src/components/sections/HeroTopologySchematic.tsx`; `src/data/faqsData.ts`; `src/data/technologiesData.ts`; `src/utils/cn.ts`; `providerReportsFailure` in `contactInquiry.ts`; service/product presentation datasets.  
**Evidence — verified reference scan:** these exports/files have no application consumers in the current source graph. `cn.ts` is the only consumer of clsx/tailwind-merge. Long service/product descriptions and short presentation copies overlap. `main.tsx` and `vite-env.d.ts` are intentional entry/declaration files, not dead code.  
**Business impact:** editors can update content that is never displayed; conflicting descriptions and dependency overhead accumulate.  
**Recommendation:** identify which content is intentionally future-facing, consolidate the content schema and retire confirmed unused code in a reviewed cleanup. Verify build output before removing dependencies; tree-shaken unused code is not necessarily being downloaded today.  
**Effort:** 2–4 hours.

### F24 — P2: Article copy-link feedback can report success on failure

**Location:** `src/pages/InsightDetailPage.tsx:71–74`.  
**Evidence — source verified:** `navigator.clipboard?.writeText(shareUrl)` is not awaited; “copied” state is set unconditionally and there is no rejection/fallback branch. Browser clipboard denial was not forced.  
**Business impact:** visitors can be told that a share link was copied when the browser did not copy it.  
**Recommendation:** await the clipboard operation, show success only after resolution and offer a selectable URL with accessible feedback on failure. Share the production canonical, not a preview localhost URL, when appropriate.  
**Effort:** 1–2 hours.

### F25 — P2: Company-profile print/export is not a verified PDF deliverable

**Location:** `CompanyProfileModal.tsx:21–25`; `src/index.css` print rules; About/Profile call-to-action wording.  
**Evidence — verified implementation, print output untested:** Download Brief creates a `.txt` file and its download worked. Print calls `window.print()`. Print CSS changes brand colors but does not isolate the profile from the full website or lay out a paginated capability document.  
**Business impact:** “download profile” can create a different artifact from what a procurement buyer expects.  
**Recommendation:** label the text brief accurately; implement profile-only print styling or provide a reviewed PDF with proper page breaks, contact details and product availability. Visually inspect every exported page.  
**Effort:** 4–8 hours, depending on the chosen deliverable.

### F26 — P2: Newsletter signup is an interest inbox, not a mailing-list service

**Location:** Footer newsletter; Web3Forms integration; README.  
**Evidence — verified architecture:** submissions are ordinary form notifications. This repository has no list management, double opt-in, suppression/unsubscribe process, campaign sender or delivery tracking. The current success wording says the request was received, which is appropriately limited.  
**Business impact:** business staff may assume subscribers will automatically receive campaigns or can easily unsubscribe from a system that does not exist.  
**Recommendation:** either keep this explicitly as requests for updates with an owner-managed consent/withdrawal process, or separately select an appropriate mailing-list platform and approve its data flow. Do not silently add marketing automation or a paid service.  
**Effort:** 1–2 hours for clear process/copy; a real mailing-list integration is a separate 1–2 day scope.

### F27 — P2: Credibility requires verified operational evidence

**Location:** About, product pages, portfolio, contact and `src/data/insightsData.ts`.  
**Evidence — verified presentation, underlying facts unverified:** no approved testimonials or live product application links are configured. About describes specialized divisions and engineering practices; articles use practice/team author names. Articles are dated December 2024–February 2025. Office address/hours are blank, and the business contact mailbox is Gmail. These are not proof of false claims or a security defect.  
**Business impact:** visitors can understand services but have limited independent evidence of who delivers them, which systems are live and what happens after contracting.  
**Recommendation:** obtain owner-approved company/team facts, an actual delivery example, scope/support/onboarding information and permission to publish real client evidence where available. Review article authors/dates and link to relevant technical sources. Consider a domain mailbox only after domain control is verified. Never fabricate headcount, partners, certifications, reviews, office locations or results.  
**Effort:** 1–3 days of content preparation with supplied evidence; approvals separate.

### F28 — P2: Accessibility states and focus behavior need a broader pass

**Location:** legacy filters in Industries/Portfolio/Insights, navigation/breadcrumbs, sticky header/floating actions and form feedback.  
**Evidence — source verified/partly sampled:** product filters expose pressed state and live counts; older filters mainly expose visual classes without equivalent selected-state semantics. Programmatic route changes scroll but do not focus/announce the new main heading. Body uses `overflow-x:hidden`, which can conceal future clipping despite passing current samples. Small dismiss/control targets and floating-button occlusion need full spacing/focus assessment.  
**Business impact:** inconsistent feedback for keyboard and assistive-technology users; narrow/zoomed layouts may fail in states not covered by this audit.  
**Recommendation:** standardize selected states and result announcements; manage route focus; verify visible focus below sticky content, label associations and target size/spacing against WCAG 2.2 AA. Test keyboard, NVDA/VoiceOver, 200–400% zoom and text spacing. Do not claim blanket conformance from passing TypeScript or a few screenshots.  
**Effort:** 1–2 days plus any issues discovered.

## Product and service evaluation

### Shared product landing-page coverage

| Required item | Current state | Next action |
| --- | --- | --- |
| Dedicated product page and overview | Present for all 12 | Preserve URLs through migration. |
| Business problems | Described indirectly in overview/benefits | Add concise verified pain-point/use-case examples. |
| Features and benefits | Present | Validate claims under F14. |
| Dashboard/interface preview | Present for all 12 | Optimize derivatives; keep illustrative labels and originals. |
| Target customers | Present | Keep buyer terminology consistent. |
| Structured use cases | Missing as a dedicated section | Add only supported scenarios. |
| Integration capabilities and limits | Scattered feature mentions, no explicit matrix | Verify named integrations and distinguish planned work. |
| Product FAQ | Missing | Answer real questions about setup, data migration, support and scope. |
| Demo/interest/contact actions | Present and status-aware | Verify provider delivery and contextual fields. |
| Real system access/security review | Outside repository | Obtain separate product evidence; do not infer from images. |

### Every product page

All rows were rendered in the browser with one H1. All share F01/F10/F12/F15 where applicable. Statuses below are current website labels, not independently certified product readiness.

| Route | Website status | Preview / specific assessment | Recommended content focus |
| --- | --- | --- | --- |
| `/products/ram-crm` | Available | CRM sales/pipeline image mapped correctly | Evidence for pipeline, quotation and follow-up behavior; actual notification integrations. |
| `/products/ram-property` | Available | Property/rent image mapped correctly | Verified rent/lease workflows, arrears, migration and onboarding boundaries. |
| `/products/ram-school` | Available | Student-results image mapped correctly | Explain which academic/fees functions are implemented versus merely pictured. |
| `/products/ram-pos` | Available | Restaurant POS preview mapped correctly | Clarify restaurant versus shop scope; verify offline, receipts and payment hardware claims. |
| `/products/ram-sms` | Available | Bulk SMS image mapped correctly | Document real sender-ID setup, supported delivery reports, coverage, charging and API scope. |
| `/products/ram-fuel` | Beta | Petro dashboard mapped correctly; name retained | Explain Petro/RAM Fuel relationship and pilot constraints; verify reconciliation and tank integrations. |
| `/products/ram-inventory` | Available | Inventory workspace mapped correctly; KES demo figures labelled | Identify supported stock workflows, units/warehouses and reporting limits. |
| `/products/ram-hr` | Beta | HR image mapped correctly; screenshot has non-Ugandan salary formatting | Label illustrative geography; validate payroll/statutory/biometric claims separately. |
| `/products/ram-erp` | In Development | ERP concept correctly labelled | Explain current scope and interest registration without implying all modules are deployable. |
| `/products/ram-analytics` | In Development | Analytics concept correctly labelled | Verify data sources, report refresh and access controls before naming connectors. |
| `/products/ram-automation` | In Development | Workflow concept correctly labelled | Distinguish a workflow illustration from an executable automation engine and real integrations. |
| `/products/ram-sports` | Coming Soon | Thunders HC website image correctly used | State that the pictured website illustrates the sports-web experience, not proof of player licensing, bookings or turnstile modules. |

### Every service page

All 13 services are published and rendered. The refreshed customer-language template and service FAQ pattern are strengths. These pages need technical SEO under F01/F02/F12 and owner-verified scope, rather than invented case studies.

| Route under `/services/` | Assessment | Recommended next refinement |
| --- | --- | --- |
| `software-engineering-development` | Clear custom-software starting point, scope and CTA | Show a verified delivery example and handover/support boundaries. |
| `website-design-development` | Understandable business objective | Explain content responsibility, hosting, maintenance and acceptance criteria. |
| `business-management-systems` | Good connection to daily operations | Clarify existing products versus a custom implementation and migration scope. |
| `it-infrastructure-networking` | Dedicated networking page with practical planning and FAQs | Confirm survey, cabling/testing deliverables and support options. |
| `cybersecurity` | Customer-focused security page; FAQ interaction worked | Qualify assessment scope, authorization and limitations; avoid absolute protection claims. |
| `cctv-surveillance` | Clear premises-security purpose | Explain survey, retention/access decisions and real equipment/support boundaries. |
| `access-control` | Clear entry/attendance purpose | Verify hardware and integration scope and who manages permissions. |
| `managed-it-services` | Clear support proposition | Publish approved response windows, coverage and exclusions only when agreed. |
| `cloud-computing-hosting` | Clear hosting-planning message | Clarify ownership, backup/restore, ongoing fees and escalation responsibilities. |
| `artificial-intelligence-automation` | Outcome-led repetitive-work message | Explain human review and verified integration/data boundaries. |
| `data-analytics-business-intelligence` | Clear reporting purpose | Name only supported data sources; describe data quality and access responsibilities. |
| `it-consulting` | Helpful planning proposition | Define the consultation output and what is free versus scoped work, if approved. |
| `digital-creative-services` | Consistent-identity objective | Add approved examples and clarify asset formats, ownership and handover. |

## Page-by-page evaluation of remaining routes

### Top-level and legal pages

| Route | Verified strengths | Main weakness / related finding | Recommendation |
| --- | --- | --- | --- |
| `/` | Clear offering, four service groups, selected products, FAQs, contact path | Heavy original card PNGs; proof limited; broken global skip link | Preserve layout; optimize assets, add only verified evidence. F03/F10/F27. |
| `/about` | Company mission/values and profile access | Long abstract headline, dense small text, unverified division/team framing, developer announcement | Simplify buyer-facing story and confirm factual claims. F09/F16/F27. |
| `/services` | Four practical groups and discoverable service catalogue | SEO and metadata architecture | Preserve grouping; add clean indexed URLs. F01/F02. |
| `/solutions` | Four cross-service blueprints and linked products/services | Dense architectural terminology and proposed rather than proven outcomes | Lead with business scenarios; clearly distinguish scope options from completed work. F14/F16. |
| `/products` | 12 cards, status filters, search, preview selector, contextual CTAs | Large images; full preview before catalogue; buyer information gaps | Optimize images and consider a more compact preview entry after measuring usage. F10/F15. |
| `/industries` | All 14 sectors, working Education filter and CTA context | Long all-industries page, small typography and weak selected-state semantics | Improve shortlist/filter feedback and link recommended products directly. F16/F17/F28. |
| `/portfolio` | 13 image previews plus 10 classified references; Websites filter worked | Long duplicate preview/reference inventory and varied image identities | Curate featured examples and keep concepts distinct from delivered projects. F10/F16/F27. |
| `/insights` | Nine articles, search works, topic categories | Dense 12px controls and older publication dates | Improve readability, selected/result feedback and editorial review. F16/F27/F28. |
| `/careers` | Culture content, no fabricated open vacancies | Intake unavailable only after filling; internal repair instructions | Fix or close intake up front. F06. |
| `/contact` | Clear tabs, labels, contextual selection and direct channels | Green CTA contrast; provider delivery unverified | Fix contrast, verify receipt and retain fallback paths. F05/F07. |
| `/legal/privacy` | Architecture and external-provider concept acknowledged | Draft, incomplete operational policy | Approve actual processing/retention/contact details. F08. |
| `/legal/terms` | Quotations distinguished from binding contracts | Draft; operational terms not approved | Owner/legal review before commercial publication. F08. |
| `/legal/cookies` | Does not invent advertising tracking | Draft and conditional hosting language | Align with actual host/fonts/storage after deployment decision. F08/F20. |
| `/legal/accessibility` | A conformance target is expressed | Implemented-feature claims exceed verified behavior | Correct defects and document honest assessment scope. F03–F05/F18/F28. |
| Unknown routes | Visible generic 404 exists | Inconsistent detail/meta/legal fallbacks and HTTP 200 shell | Unify route resolution and host behavior. F13. |

### Every portfolio detail page

All ten rendered. Every page has a classified example, challenge, proposed solution, implementation approach and CTA. None was verified as a completed client deployment. Architectural benchmarks must remain explicitly targets.

| Route under `/portfolio/` | Specific review focus |
| --- | --- |
| `multi-tenant-property-arcade-suite` | Clarify internal/example scope and align rental feature claims with actual RAM Property evidence. |
| `school-competency-bursar-portal` | Verify grading/fees claims separately; retain clear demonstration classification. |
| `fuel-station-wet-stock-telemetry` | Distinguish real measured telemetry from proposed pump/tank architecture. |
| `enterprise-corporate-portal-architecture` | Claims of high-performance/technical SEO need measured acceptance criteria; current hash SEO is incomplete. |
| `multi-floor-campus-vlan-network-blueprint` | Present segmentation/failover targets as design assumptions requiring a site survey. |
| `perimeter-hd-ip-surveillance-architecture` | Replace absolute retention guarantees with measured bitrate/storage/site assumptions. |
| `biometric-door-turnstile-access-blueprint` | Clarify safety, permissions and hardware-integration scope; do not imply certified installation. |
| `automated-invoice-ocr-lead-workflow` | Retain human review and distinguish concept from a running integrated workflow. |
| `enterprise-visual-identity-design-system` | Show approved assets/output ownership; avoid a schematic standing in for actual design examples. |
| `docker-cloud-devops-321-backup-architecture` | Treat availability/backup targets as targets until deployment and restore tests exist. |

Shared next step: reduce ornamental schematics/code labels and small text where they impede explanation; use genuine supporting evidence where approved. F14/F16/F27.

### Every article page

All nine rendered, with article content, share controls and related links. Related-slug references resolved. Author identities, editorial sign-off and historical dates were not independently verified. Clipboard error handling and hash/social metadata issues apply to all.

| Route under `/insights/` | Recommended editorial review |
| --- | --- |
| `architecting-offline-resilient-business-systems-east-africa` | Validate implementation assumptions and distinguish resilience guidance from guaranteed product offline support. |
| `3-2-1-backup-cybersecurity-baseline-uganda-smes` | Confirm current backup guidance with sources and practical restore-test limitations. |
| `vlan-segmentation-dual-isp-failover-enterprise-networks` | Clarify failover assumptions and avoid implying zero downtime. |
| `practical-ai-workflow-automation-without-hype` | Retain useful human-review framing; verify examples and integration availability. |
| `cloud-migration-corporate-email-authentication-spf-dkim-dmarc` | Review absolute statements about every RAM TECH deployment and link authoritative technical guidance. |
| `automating-property-fuel-retail-reconciliation` | Keep operational benefits distinct from measured customer results. |
| `digital-transformation-roadmap-paper-to-erp` | Add a concise next-step checklist linked to relevant verified services. |
| `intelligent-ip-cctv-storage-retention-biometric-access` | Clarify retention calculations, safety assumptions and site-specific design limitations. |
| `ram-tech-multidisciplinary-enterprise-architecture-vision` | Confirm corporate/team claims and publication/update history with the owner. |

These are editorial verification tasks, not assertions that every article is technically incorrect. F12/F24/F27.

## Responsive design and accessibility results

| Requested device class | Viewport tested | Routes sampled | Result |
| --- | --- | --- | --- |
| Phone | 390 × 844 | Home, Products, CRM, Networking, Contact, About | No detected in-flow horizontal overflow; small text on older templates. |
| Narrow phone | 320 × 740 | Home, Products, Contact | No detected in-flow horizontal overflow in sampled states. |
| Tablet | 768 × 1024 | Home, Products, CRM, Networking, Contact, Portfolio | No detected in-flow horizontal overflow. |
| Laptop | 1366 × 900 | Same six | No detected in-flow horizontal overflow; desktop menu additionally tested. |
| Desktop | 1920 × 1080 | Same six | No detected in-flow horizontal overflow. |
| Large monitor | 2560 × 1440 | Same six | No detected in-flow horizontal overflow; max-width content contains line lengths. |

Widths reported by the document are eight pixels smaller because of the vertical scrollbar. These are 33 samples, not exhaustive validation of all 58 pages at six sizes. Global `overflow-x:hidden` means “no horizontal scroll” alone is not sufficient; the sample also checked bounding boxes of in-flow main/header/footer elements. Absolute/fixed decorations, open menus at every size, 400% zoom, real mobile browser toolbars and all modal scroll states need further assessment.

Accessibility positives include landmarks, image alternative text, labelled primary forms, focus-visible CSS, native service details/summary controls, product live counts and consent feedback. Verified failures are F03/F04/F05. Next test screen readers, focus order/return, sticky-header obscuration, target spacing, text reflow and form error associations. Reference WCAG 2.2 AA, including 2.4.11 and 2.5.8; do not confuse the AAA focus-appearance criterion with an AA requirement.

## Performance evaluation and acceptance targets

| Measurement | Verified local result | Interpretation |
| --- | ---: | --- |
| Built HTML including inline app | 856,447 bytes | Entire marketing application and CSS delivered together. |
| Gzipped HTML | 245,779 bytes | A reasonable starting artifact, not proof of fast mobile rendering. |
| Inline JavaScript | Approximately 801,325 bytes | Reduce initial route code and permit independent caching. |
| Inline CSS | Approximately 52,248 bytes | No evidence of excessive CSS alone; route/DOM complexity also matters. |
| Preview originals combined | 20,081,305 bytes | Not all fetched immediately; expensive as the visitor scrolls. |
| Largest screenshot | 2,201,738 bytes, RAM Property | Full original currently used in small cards. |
| Public asset HTTP availability | 59/59 successful | Availability does not measure visual quality or transfer efficiency. |
| LCP / INP / CLS | **Not measured** | No field data or supported local timing capture; no passing claim. |

Retain WebP editorial imagery, explicit image dimensions and lazy cards. Optimize screenshots first, then standard production chunks/caching, font loading and unnecessary initial content. Google Fonts currently requests three families and several weights; measure actual use and consider a smaller self-hosted subset. Test fonts blocked and slower mobile connections before release.

Production acceptance should use representative real pages and cold-cache mobile lab runs, followed by real-user data when available. Good Core Web Vitals targets are LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1 at the 75th percentile. These are targets from Google's documentation, not observed RAM TECH results. Do not optimize against a development-server timing or promise a 100 Lighthouse score.

## SEO and local discoverability plan

1. Resolve F01 before investing heavily in keywords or additional articles. Use distinct crawlable product/service URLs and meaningful initial HTML.
2. Generate the complete publishable sitemap from one route registry; use actual canonical URLs, supported indexing policy and real last-modification dates.
3. Keep titles concise and specific: product/service + principal benefit/location where relevant + RAM TECH. Avoid appending the same long enterprise phrase everywhere.
4. Generate social image/URL metadata per page type and validate Organization, Service, Article and BreadcrumbList data against displayed content.
5. Keep Uganda/East Africa relevance through real scenarios, UGX examples where appropriate, geography-specific service coverage and approved contact details. Retain international inquiry options.
6. Do not manufacture a Kampala street address, map pin, office hours, local testimonials, certifications or LocalBusiness fields. A real address/business profile can be added only when supplied and verified.
7. After production ownership is established, configure Search Console, submit the sitemap, inspect product/service indexing and monitor actual search queries. Domain ownership and indexing were not checked in this audit.

## Security, privacy and dependency assessment

### Verified security posture

- No known advisories were returned by the live npm audit on this date. This does not establish that every dependency or application behavior is vulnerability-free.
- The site is a static marketing frontend with no user accounts, protected resources or local payment collection. Application authentication/authorization is not applicable here; it must be reviewed separately for actual product applications.
- React renders supplied text normally; no application `dangerouslySetInnerHTML`/`eval` path was found by the source scan. Dynamic JSON-LD is assigned through `textContent`.
- Web3Forms identifiers are designed to be public. The helper rejects conflicting Web3Forms endpoints, avoiding accidental key transmission to a stale provider URL. Do not put a private API secret, mailbox password or server credential into this code or public Vite environment variables.
- Contact/newsletter honeypots, validation and consent help UX/abuse control, but client-side checks are bypassable. Provider-side protections and quota/domain controls need account-level verification; no CAPTCHA or paid service should be introduced without a justified need.

### Dependency freshness

Live npm results show newer releases for several packages. Selected examples:

| Package | Installed | Registry latest observed | Action |
| --- | --- | --- | --- |
| React / React DOM | 19.2.6 | 19.3.1 | Assess a coordinated minor update and regressions; no advisory found requiring emergency replacement. |
| Vite | 7.3.7 | 8.4.1 | Major upgrade requires compatibility review with React plugin/Tailwind/singlefile. |
| Tailwind / Vite plugin | 4.1.17 | 4.3.5 | Update together after release checks exist. |
| Lucide React | 1.83.0 | 1.88.0 | Currently within configured semver range; verify icon changes. |
| Framer Motion | 14.14.0 | 15.0.1 | Review major changes and reduced-motion behavior before updating. |
| TypeScript | 5.9.3 | 7.0.2 | Major tooling migration is not an audit prerequisite. |
| vite-plugin-singlefile | 2.3.0 | 2.3.4 | Reassess whether the production single-file mode is still desirable. |

The exact live output, including type packages and tailwind-merge, is retained in `output/audit/npm-outdated-online.json`. Newer does not automatically mean insecure, and there is no recommendation to run a blind major-version upgrade.

### Production checks still required

Verify actual TLS/redirects/headers, provider account configuration, anti-abuse controls and allowed origins; document processors/retention and remove public development controls from production. Keep preview/staging out of indexing where exposed publicly. No remote exploit testing, private mailbox access or scan of unrelated company systems was performed.

## Business positioning and conversion

A first-time visitor can understand that RAM TECH builds software, supplies business systems and installs/supports infrastructure and security. The homepage and service grouping communicate this more clearly than the older “architecture/enterprise ecosystem” language. The main conversion paths—demo, quote, consultation and direct contact—are present and often preserve context.

The largest business improvements are to make advertised product readiness defensible, prove a small number of real delivery outcomes, explain onboarding/support and ensure every inquiry is received. A short truthful proof item is more valuable than another collection of technical terms. If there are no publishable client results, use a labelled internal demonstration or an owner-approved project walkthrough.

Recommended content hierarchy for product pages: who it serves → task/problem → supported workflow → genuine preview → verified features/integrations → onboarding/support → FAQ → one primary action. For services: business need → scope/deliverables → process → evidence → scope-specific CTA. For the portfolio: a small featured selection before the complete classified gallery.

Pricing does not need to be invented. Explain what determines a quotation—users/sites, modules, hardware, migration, integrations and support—if approved. Keep appointment requests clearly distinguished from confirmed bookings. A domain email can strengthen consistency after ownership is established, but replacing the working supplied mailbox is not necessary to complete the current audit.

## Enterprise UX benchmarks

These are directional references, not claims that RAM TECH needs the same business scale or a copied design. Official Stripe Payments and Zoho CRM pages were reviewed as reference material.

| Benchmark pattern | Useful RAM TECH interpretation |
| --- | --- |
| Stripe: organized product/use-case navigation and clear next steps | Make the product/service decision easier; preserve RAM TECH colors and practical local language. |
| Zoho CRM: feature explanations, product imagery, FAQ and integration questions | Complete buyer decision sections using actual RAM TECH product evidence. |
| Established enterprise product sites generally distinguish product information, documentation, sales contact and support | Do not treat one generic Contact CTA as a substitute for explaining implementation/support responsibilities. |
| Evidence-rich product stories | Use only approved, genuine proof; do not imitate another vendor's customer counts, certificates or testimonials. |

Avoid copying Stripe's gradients or Zoho's messaging. RAM TECH's distinctive opportunity is a coherent combination of business software and physical IT delivery for Uganda/East Africa, with clear international service options.

## Prioritized implementation roadmap for approval

### Phase 1 — Repair customer access and establish truthful intake

**Suggested scope:** F03, F04, F05, F06, F09; controlled verification under F07; start F08/F14 owner review.  
**Estimated engineering work:** 2–3 days, excluding external reviews and mailbox access.  
**Acceptance:** skip link focuses main without route change; both dialogs support keyboard use; primary CTA contrast passes; careers either delivers through an approved flow or clearly states intake is closed; no public production config inspector; provider response and mailbox receipt recorded for authorized test requests. No working CTA is removed without a suitable replacement.

### Phase 2 — Establish crawlable, reproducible production delivery

**Suggested scope:** F01/F02/F12/F13/F19/F20/F22; essential F21 recovery.  
**Estimated engineering work:** 4–6 days; depends on host/domain selection.  
**Acceptance:** directly requested product/service URLs render the correct initial content and metadata; old hash links have a compatibility plan; sitemap contains canonical published routes; unknown routes have consistent status/indexing behavior; CI runs typecheck/build and key regressions; actual deployment headers/TLS/caching/rollback are documented and checked.

### Phase 3 — Improve speed and finish the product experience

**Suggested scope:** F10/F11/F15/F16/F17/F18/F28 and remaining product-claim review.  
**Estimated engineering work:** 4–7 days plus content review, overlapping route/build work where possible.  
**Acceptance:** card images use optimized responsive derivatives while originals remain accessible; mobile lab tests are recorded; legacy templates use consistent readable hierarchy; each product's use cases/FAQ/integration statements are backed by approved facts; selected/focus states and reduced-motion behavior are tested.

### Phase 4 — Strengthen evidence and operational handover

**Suggested scope:** F21/F23–F27 plus agreed remaining editorial work.  
**Estimated engineering/content work:** 2–4 days, with ongoing owner responsibilities.  
**Acceptance:** profile export is labelled accurately and visually verified if PDF; clipboard failure feedback is honest; newsletter process has an owner and withdrawal path or a separately approved list service; approved company/project evidence replaces unsupported assertions; unused content and documentation are reconciled; monitoring/runbook ownership is assigned.

Phases are estimates, not a promised calendar schedule. Some work overlaps; owner decisions, content evidence, legal review and production access are dependencies. Do not introduce a CMS, custom database, authentication system or extra animation dependencies without an explicit business requirement.

### Production release gates

- All P1 findings resolved or explicitly accepted by the owner with a documented reason; no unresolved known critical vulnerability.
- Approved product capability/status matrix and legal/privacy content.
- Working end-to-end primary lead path with actual mailbox receipt; no unconfigured form presented as usable intake.
- Keyboard-accessible navigation, skip link, dialogs and forms; priority contrast issues resolved; screen-reader/zoom checks recorded.
- Clean canonical/indexable page architecture and validated sitemap/social metadata.
- Measured mobile performance and asset budgets; no assertion of field CWV success until data exists.
- Verified hosting/TLS/headers/404/caching behavior, source/build reproducibility and rollback instructions.
- Named owner for inquiries, privacy requests, monitoring and future content updates.

**Approval requested before implementation:** approve or revise the four-phase scope, starting with Phase 1. This audit does not authorize a redesign, product-feature invention, external message campaign or production deployment. No major website changes have been made as part of the audit.

## Evidence files and references

Local evidence:

- `output/audit/source-inventory.json` — source/routes/assets inventory, sitemap coverage and bundle metadata.
- `output/audit/production-checks.json` — built preview HTTP/asset checks, sizes and helper assertions.
- `output/audit/content-checks.json` — product preview mapping, reference integrity and contact button contrast calculation.
- `output/audit/browser-checks.json` — recorded summary of route, viewport and interaction observations.
- `output/audit/npm-audit-online.json` — live dependency advisory result.
- `output/audit/npm-outdated-online.json` — live dependency freshness result. Initial cached/offline-attempt artifacts are also retained but the online files are authoritative for this audit.

Primary references reviewed on the audit date:

1. [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — fragment-based content URLs and crawlability.
2. [Google: URL structure best practices](https://developers.google.com/search/docs/crawling-indexing/url-structure) — canonical page URL design.
3. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — normative accessibility requirements, including contrast and keyboard behavior.
4. [W3C: Focus not obscured, minimum](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum) and [Target size, minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) — further test criteria.
5. [Google: About PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about) — LCP, INP and CLS thresholds and lab/field distinction.
6. [Stripe Payments](https://stripe.com/payments) and [Zoho CRM](https://www.zoho.com/crm/) — product navigation and decision-content benchmarks; no design or business claims copied.

