<div align="center">

# 🏛️ Reckon — Architecture & Construction

**An editorial architecture portfolio and project enquiry platform**

Mirpur, Azad Jammu & Kashmir, Pakistan

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#-technology-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#-technology-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#-technology-stack)
[![Node.js](https://img.shields.io/badge/Node.js-24.2%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](#-technology-stack)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](#-deployment)
[![Resend](https://img.shields.io/badge/Resend-171717?style=for-the-badge&logo=resend&logoColor=white)](#-technology-stack)

[![Live Website](https://img.shields.io/badge/Live_Website-073B4C?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.reckonak.com/)
[![Explore Projects](https://img.shields.io/badge/Explore_Projects-C5A36A?style=for-the-badge&logoColor=white)](https://www.reckonak.com/projects)
[![Book a Consultation](https://img.shields.io/badge/Book_a_Consultation-073B4C?style=for-the-badge)](https://www.reckonak.com/consultation)

*Designing spaces. Building excellence.*

</div>

---

## 📖 Overview

Reckon is an architecture, interiors, engineering and construction portfolio built around visual storytelling and an accessible client enquiry experience. The platform brings together curated project case studies, interactive design details, architectural insights, service information and consultation requests.

The frontend uses lightweight JavaScript and CSS with shared HTML templates. A Node.js static export powers the Vercel deployment, while a dedicated serverless endpoint handles enquiries and email delivery. A separate, persistent Node.js mode supports authenticated content editing.

## 📸 Project Showcase

| Grand Arch Villa | White Kitchen |
| :---: | :---: |
| ![Grand Arch Villa exterior](public/images/grand-arch-villa-angle.webp) | ![White Kitchen interior](public/images/kitchen-island.webp) |
| **Residential architecture** | **Interior design** |
| ![Classical Estate exterior](public/images/classical-estate-front.webp) | ![Courtyard Mosque exterior](public/images/courtyard-mosque-approach.webp) |
| **Classical Estate** | **Courtyard Mosque** |

Project visualizations are portfolio imagery supplied by the studio; illustrative concept imagery does not represent completed construction.

## ✨ Features

| Experience | Capabilities |
| --- | --- |
| 🎬 Cinematic homepage | Animated hero carousel, synchronized headings, manual slide controls and scroll reveals |
| 🏙️ Project portfolio | Category filters, project case studies and image galleries |
| 🛋️ Interior design | Interactive detail hotspots and image-focused exploration |
| 🏗️ Services | Architecture, interiors, 3D visualization, structural design, construction and supervision |
| 📚 Architectural journal | Editorial articles, related insights and studio principles |
| 👥 Studio | Team introductions, contact channels and location information |
| 📬 Enquiries | Project and consultation forms, reference-file attachments and branded email notifications |
| 📱 Responsive design | Mobile navigation, keyboard-accessible controls and reduced-motion support |
| 🔎 Search visibility | Canonical links, page metadata, structured data, sitemap and robots.txt |
| 📝 Content editor | Authenticated JSON and media management in persistent Node.js mode |

## 🛠️ Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Rendering | Shared JavaScript HTML templates |
| Runtime | Node.js 24.2+ (ES modules) |
| Animations | CSS transitions, Intersection Observer, browser animation APIs |
| Content | JSON and filesystem |
| Production API | Vercel Functions |
| Email | Resend REST API |
| Hosting | Vercel |
| Analytics | Optional, consent-controlled Google Analytics |
| Testing | Node.js built-in test runner |
| Version control | Git and GitHub |

The project has **zero runtime npm dependencies**.

## 🏛️ System Architecture

```mermaid
flowchart TB
    C["Content collections<br/>JSON + media assets"] --> T["Shared HTML templates"]
    T --> B["Static build<br/>export.mjs"]
    B --> V["Vercel static hosting"]
    V --> U["Website visitors"]
    U --> F["Enquiry / consultation"]
    F --> A["Vercel Function<br/>POST /api/inquiry"]
    A --> E["Validation + attachment checks"]
    E --> R["Resend API"]
    R --> I["Studio inbox"]
    T --> N["Persistent Node.js server"]
    N --> M["Authenticated studio editor"]
    M --> D["Persistent content + media"]
    D --> N
    classDef primary fill:#073B4C,color:#fff,stroke:#C5A36A
    class B,V,A,N primary
```

**Production:** the public pages are generated at build time and served from Vercel. Enquiries are processed by the serverless function. The filesystem-backed editor is available only when running the persistent Node.js server.

## 🔁 Enquiry Workflow

```mermaid
flowchart LR
    A["Submit project details"] --> B{"Validate form<br/>and attachment"}
    B -->|Valid| C["Resend API"]
    B -->|Invalid| D["Validation feedback"]
    C -->|Accepted| E["Confirmation + studio notification"]
    C -->|Failed| F["Retry or contact studio"]
```

Consultation forms collect a requested appointment time; the studio confirms availability separately.

## 📂 Project Structure

```text
.
├── api/
│   └── inquiry.js          # Serverless enquiry endpoint
├── public/
│   ├── images/             # Project imagery and renders
│   ├── fonts/              # Local fonts and license notices
│   ├── app.js              # Client-side interactions
│   ├── editor.js           # Standalone content editor
│   └── *.css               # Design, editorial and motion styles
├── src/
│   ├── views.js            # Page templates and routes
│   ├── features.js         # Interactive homepage sections
│   ├── editorial.js        # Journal, studio principles and footer
│   ├── practice.js         # About and service content
│   ├── identity.js         # Brand and portfolio identity
│   ├── studio.json         # Studio process content
│   └── admin.html          # Authenticated editor
├── content.json            # Seed content collections
├── export.mjs              # Static export, sitemap and robots.txt
├── server.js               # Persistent Node.js server
├── site.test.js            # Automated tests
├── .env.example            # Local environment template
├── package.json
└── vercel.json
```

## 🚀 Getting Started

### 📋 Prerequisites

- Node.js **24.2 or later**
- Git

### 📥 Installation

```bash
git clone https://github.com/umair-aziz025/reckon.pk.git
cd reckon.pk
cp .env.example .env
node --env-file=.env server.js
```

On Windows PowerShell, use `Copy-Item .env.example .env` in place of `cp`.

Open [http://localhost:3000](http://localhost:3000). If environment variables are configured separately, `npm start` also launches the server.

The public pages run without email credentials. Email delivery requires Resend configuration.

### 🧪 Tests and Build

```bash
npm test
node export.mjs
```

The export writes static pages and assets to `dist/`. Serve this folder at the root of a static server for a preview; it does not include a running enquiry backend or editor.

## 🔑 Environment Configuration

Copy `.env.example` for local development. Configure secrets through the hosting environment rather than committing them.

| Variable | Purpose |
| --- | --- |
| `ORIGIN` | Exact origin for the persistent server, default `http://localhost:3000` |
| `PORT` / `HOST` | Server listener, default `3000` / `127.0.0.1` |
| `DATA_DIR` | Persistent content and upload directory, default `data` |
| `ADMIN_PASSWORD` | Unique secret of at least 20 characters to enable the standalone editor |
| `TRUST_PROXY` | Enable only behind a correctly configured trusted reverse proxy |
| `RESEND_API_KEY` | Server-side email API credential |
| `MAIL_FROM` | Resend-verified sender |
| `MAIL_TO` | Optional recipient override for the Vercel enquiry endpoint |
| `GA_ID` | Optional analytics measurement ID |
| `SEARCH_VERIFICATION` | Optional search-site verification |

The Vercel function defaults to the studio inbox when `MAIL_TO` is omitted. The standalone server currently uses the studio inbox defined in its source. The static export uses the canonical origin `https://www.reckonak.com`.

## ☁️ Deployment

### ⚡ Vercel

1. Import the repository into Vercel and select the deployment branch.
2. Use a compatible Node.js runtime.
3. The provided `vercel.json` runs `node export.mjs` and serves the `dist/` output.
4. Set `RESEND_API_KEY`, `MAIL_FROM` and, optionally, `MAIL_TO` in project environment settings.
5. Connect the intended domain, verify the sender in Resend, and test enquiry delivery.

### 🖥️ Persistent Node.js

Run the application with a persistent writable `DATA_DIR`, HTTPS reverse proxy and a private application port. Set `ADMIN_PASSWORD` to enable the editor. Open `/admin` using the studio administrator account. Use the editor with one active editing session and back up content and media.

The Vercel static deployment does not provide persistent content editing; modify the seed JSON and redeploy, or host the standalone Node.js server.

## 🛡️ Security & Privacy

The application uses server-side email credentials, request origin and form validation, a honeypot, attachment signature and size checks, and escaped HTML email content. The standalone server includes authenticated editor access, request limits and HTTP security headers. Attachment signature validation is not equivalent to malware scanning. Production deployments should use appropriate spam controls, secure hosting configuration and approved public content.

## 📄 Attribution & Licensing

Website for **Reckon Architecture & Construction**. Design and development credit: **[WebPulse Studio](https://www.webpulsestudio.co.uk/)**, as credited by the website.

Project imagery, brand materials and studio content retain their respective ownership and restrictions. Locally hosted fonts include their license notices in `public/fonts/`. No repository-wide open-source license is specified.

---

<div align="center">

**Reckon Architecture & Construction** · Mirpur, Azad Jammu & Kashmir

*We Build Your Future.*

[Website](https://www.reckonak.com/) · [Projects](https://www.reckonak.com/projects) · [Consultation](https://www.reckonak.com/consultation)

</div>
