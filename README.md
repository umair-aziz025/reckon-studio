# 🏛️ Reckon — Architecture & Construction

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white" />
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&amp;logo=css3&amp;logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black" />
  <img alt="Node.js 24.2+" src="https://img.shields.io/badge/Node.js-24.2%2B-339933?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&amp;logo=vercel&amp;logoColor=white" />
  <img alt="Resend" src="https://img.shields.io/badge/Resend-000000?style=for-the-badge&amp;logo=resend&amp;logoColor=white" />
  <img alt="Zero runtime npm dependencies" src="https://img.shields.io/badge/npm_dependencies-0-073B4C?style=for-the-badge" />
</p>

**A premium architectural portfolio and project enquiry platform for Reckon Architecture & Construction, based in Mirpur, Azad Jammu & Kashmir, Pakistan.**

Designed to showcase residential architecture, interior design, engineering and construction services through real project visualizations, expressive typography and interactive editorial layouts.

**Designing Spaces. Building Excellence.**

[🌐 Visit the website](https://www.reckonak.com/) · [Explore projects](https://www.reckonak.com/projects) · [Book a consultation](https://www.reckonak.com/consultation)

## 📸 Selected Project Visualizations

These are portfolio renders supplied by Reckon, not website screenshots or claims of completed construction.

| Residential architecture | Interior design |
| --- | --- |
| ![Grand Arch Villa exterior](public/images/grand-arch-villa-angle.webp) | ![White Kitchen interior](public/images/kitchen-island.webp) |
| **Grand Arch Villa** | **White Kitchen** |
| ![Classical Estate exterior](public/images/classical-estate-front.webp) | ![Courtyard Mosque exterior](public/images/courtyard-mosque-approach.webp) |
| **Classical Estate** | **Courtyard Mosque** |

## ✨ Features

- 🎞️ **Cinematic hero carousel:** four featured project slides, automatic five-second transitions, synchronized headings and manual navigation.
- 🏘️ **Selected Works:** curated homepage portfolio, category filters, dedicated project case studies and large image galleries.
- 🛋️ **Interactive interior design:** explore lighting, cabinetry and island details through image hotspots and a dedicated detail dialog.
- 🏗️ **Service catalogue:** architecture, interior design, 3D visualization, structural engineering, construction and site supervision.
- 📐 **Why Reckon:** six interactive studio principles with paired, illustrative process imagery.
- 📖 **Architecture journal:** insight articles with editorial layouts and related story navigation.
- 👥 **Studio and team:** company profile, professional team introductions and direct contact channels.
- 📩 **Project enquiries and consultations:** validated forms, optional reference-file attachments and Resend email delivery with client reply-to addresses.
- 📱 **Responsive and accessible interface:** mobile navigation, keyboard-accessible dialogs, subtle scroll reveals and reduced-motion support.
- 🔎 **SEO foundations:** page-specific titles, descriptions, canonical links, Open Graph metadata, sitemap and robots.txt.
- 📝 **Custom content editor:** authenticated management of projects, services, insights, team profiles, reviews and media when running the persistent Node.js server.
- 🖼️ **Optimized assets:** WebP imagery and locally hosted fonts, with no external UI framework or template dependency.

## 🧰 Technology Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Frontend | HTML5, CSS3, vanilla JavaScript | Responsive layouts and browser interactions |
| Rendering | JavaScript HTML templates | Shared layouts, page generation and server rendering |
| Runtime | Node.js 24.2+ (ES modules) | HTTP server, file handling and static generation |
| Motion | CSS transitions, browser animation APIs, Intersection Observer | Carousels, reveal effects and interactive sections |
| Content | JSON and filesystem | Project and editorial collections |
| Production API | Vercel Functions | Contact and consultation submissions |
| Email | Resend REST API | Branded notifications to the studio |
| Hosting | Vercel | Static delivery and enquiry endpoint |
| Domain / DNS | GoDaddy | Custom domain configuration |
| Analytics | Google Analytics (optional, opt-in) | Visitor measurement |
| Testing | Node.js built-in test runner | HTTP and functional checks |
| Version control | Git and GitHub | Source management |

**No React, Next.js, Tailwind CSS, external database or npm runtime dependencies.**

## 🏗️ Architecture Overview

```mermaid
flowchart TD
    A[JSON content and studio data] --> B[Shared HTML templates]
    B --> C[Static export - export.mjs]
    C --> D[Vercel static hosting]
    P[CSS, JavaScript, fonts and WebP] --> C
    D --> E[Website visitor]
    E --> F[Projects, services and insights]
    E --> G[Enquiry or consultation form]
    G --> H[Vercel API - /api/inquiry]
    H --> I[Validation and attachment checks]
    I --> J[Resend email API]
    J --> K[Reckon studio inbox]
    B --> L[Persistent Node.js server]
    L --> M[Authenticated studio editor]
    M --> N[Persistent content and media storage]
    N --> L
```

The live Vercel configuration generates static HTML at build time and uses a serverless function for enquiries. The standalone Node.js server also supports server-rendered pages and persistent editing.

## 🔁 Enquiry Workflow

```mermaid
flowchart LR
    A[Visitor opens form] --> B[Enter project details]
    B --> C[Optional PDF or image]
    C --> D[Submit request]
    D --> E{Valid request?}
    E -->|No| F[Show validation message]
    E -->|Yes| G[Send using Resend]
    G --> H{Delivered by API?}
    H -->|No| I[Show retry or WhatsApp option]
    H -->|Yes| J[Show confirmation]
    H -->|Yes| K[Studio receives notification]
    K --> L[Reply to client]
```

Consultation submissions are requests for a preferred appointment, not automatically confirmed bookings.

## 📂 Project Structure

```text
.
├── api/
│   └── inquiry.js          # Vercel serverless email endpoint
├── public/
│   ├── images/             # Project renders and illustrative imagery
│   ├── fonts/              # Local fonts and their licenses
│   ├── app.js              # Client-side interactions
│   ├── editor.js           # Standalone admin editor
│   ├── style.css
│   ├── design.css
│   ├── editorial.css
│   ├── identity.css
│   └── home-motion.css     # Homepage animation and layout
├── src/
│   ├── views.js            # Page templates and routes
│   ├── features.js         # Hero, interior viewer and services
│   ├── editorial.js        # Journal, studio principles and footer
│   ├── practice.js         # About and services content
│   ├── identity.js         # Brand mark, team and project index
│   ├── studio.json         # Studio process and principles
│   └── admin.html          # Authenticated editor interface
├── content.json            # Seed content collections
├── server.js               # Persistent Node.js HTTP server
├── export.mjs              # Static HTML and SEO file generation
├── site.test.js            # Site tests
├── .env.example            # Local environment template
├── package.json
└── vercel.json
```

## ⚡ Quick Start

### Prerequisites

- Node.js **24.2 or newer**
- Git

Clone either synchronized repository:

```bash
git clone https://github.com/umair-aziz025/reckon.pk.git
cd reckon.pk
```

Or use the [Reckon mirror](https://github.com/thezain9/reckonak.com).

### Run locally

```bash
cp .env.example .env
node --env-file=.env server.js
```

On Windows PowerShell use `Copy-Item .env.example .env` instead of `cp`.

Open **http://localhost:3000** using that exact hostname. Alternatively, run `npm start` if environment variables are already set. No dependency installation is needed.

Public pages work without email credentials; live submissions require email configuration.

### Build a static preview

```bash
node export.mjs
```

Generated pages and assets are written to `dist/`. Serve that folder at the root of a static HTTP server. Remove stale output before rebuilding after route changes. Static-only previews do not have a working enquiry backend or admin editor.

### Run tests

```bash
npm test
```

The built-in test suite checks routes, rendered pages, editor behavior and form handling without sending live email.

## 🔐 Environment Variables

Copy `.env.example` for local development. Keep real secrets out of Git.

### Vercel production

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend sending API key (secret) |
| `MAIL_FROM` | Sender address verified in Resend, optionally with a display name |
| `MAIL_TO` | Destination inbox; defaults to the studio inbox when omitted |
| `GA_ID` | Optional Google Analytics measurement ID |

The static exporter sets the canonical origin to `https://www.reckonak.com`. Configure a verified sender domain in Resend separately; the display name does not create a mailbox.

### Standalone Node.js server

| Variable | Default / role |
| --- | --- |
| `ORIGIN` | `http://localhost:3000` locally; set to the exact production origin on a persistent host |
| `PORT` | `3000` |
| `HOST` | `127.0.0.1` |
| `DATA_DIR` | `data`; persistent writable content and media directory |
| `TRUST_PROXY` | `0`; enable only when a trusted proxy overwrites X-Real-IP and blocks direct access |
| `ADMIN_PASSWORD` | Unique secret of at least 20 characters to enable the editor |
| `RESEND_API_KEY`, `MAIL_FROM` | Required for live email |
| `SEARCH_VERIFICATION` | Optional Google verification setting in the environment template |
| `GA_ID` | Optional analytics setting |

The standalone server currently sends to the configured studio inbox in its source code; `MAIL_TO` is supported by the separate Vercel endpoint.

## 🚀 Deployment

### Vercel (current website configuration)

1. Import the repository into Vercel and select the appropriate Git branch.
2. Use Node.js compatible with the project's engine requirement.
3. The included `vercel.json` specifies build command `node export.mjs`, output directory `dist` and clean URLs.
4. Add the production email environment variables in project settings.
5. Deploy and connect the custom domain using the DNS records shown in Vercel.
6. Verify the sender domain in Resend, then test a real enquiry and confirm inbox receipt.
7. Submit `https://www.reckonak.com/sitemap.xml` to Google Search Console.

Vercel hosts the exported public site and the enquiry function. It **does not** provide the persistent filesystem-backed studio editor; edit seed content in Git and redeploy, or use the standalone hosting option.

### Persistent Node.js hosting

Run a single Node.js process behind an HTTPS reverse proxy with a private app port and persistent writable `DATA_DIR`. Use a proxy body limit around 6 MB. Back up the content and uploads outside the web root, restrict access, and test restores. Rate limits on the standalone server are per process.

## 📝 Content Management

For Vercel, change `content.json` or the relevant template/assets and redeploy.

For a persistent Node.js deployment, open `/admin` over HTTPS in a private browser window. Sign in as `studio` with the hosting administrator's secret.

1. Select projects, services, insights, team or reviews.
2. Add or update entries with distinct titles and descriptions; changes to titles can change their URLs.
3. Use accurate credits, status and project details. Keep illustrative concepts explicitly labelled.
4. Upload JPEG, PNG or WebP images up to 5 MB and arrange galleries in viewing order. Uploads are public immediately.
5. Publish the draft and verify the public page. Use one editor at a time since publishing replaces the collections.

After the first publish, `DATA_DIR/content.json` overrides the repository's seed content. Never commit live data or private backups. Close the private browser when finished to clear HTTP Basic authentication.

## 🛡️ Security and Privacy

- HTTPS and server-side environment variables for mail credentials.
- Origin checks, honeypot fields, required-field validation and attachment type/size checks on forms.
- Branded HTML emails on Vercel with the submitter's address used as reply-to.
- Vercel endpoint accepts PDF, JPEG and PNG attachments up to 4 MB; standalone handler allows up to 5 MB.
- Standalone server includes Basic authentication for admin, per-process request rate limits and security headers.
- Attachments are forwarded to the email provider, not retained as application files. Signature checks are not malware scanning; enable inbox/provider scanning.
- Optional analytics is controlled through the site's consent interface.

For production handover, confirm office directions, staff bios, permissions, approved reviews, social links, domain ownership, email delivery and privacy/terms. Maintain restricted, encrypted off-site backups for persistent editing deployments.

## 🗺️ Future Improvements

- Add approved team portraits and more verified project case studies.
- Extend the portfolio with real commercial projects as they become available.
- Consider a persistent CMS if live editing on Vercel is required.
- Continue reviewing accessibility, performance, spam controls and search visibility.

## 📄 Content and Licensing

Reckon project renders are supplied by the studio. Generated commercial concept imagery and supporting process illustrations are identified as illustrative, not completed client projects. Do not redistribute assets without the relevant permission. Locally hosted fonts include their SIL Open Font License files in `public/fonts/`. No repository-wide open-source license is specified.

---

**Reckon Architecture & Construction** · Mirpur, Azad Jammu & Kashmir

*We Build Your Future.*
