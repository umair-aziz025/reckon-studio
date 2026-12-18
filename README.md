# Reckon Architecture & Construction

A server-rendered portfolio and enquiry site for the Mirpur studio. Built with Node.js 24.2+ and browser standards. No package installation, build, external theme, database service or GitHub Actions required.

## Local preview

Run from the repository root.

```sh
cp .env.example .env
node --env-file=.env server.js
```

Open http://localhost:3000 using that exact hostname. For Windows PowerShell use `Copy-Item .env.example .env`. Set ADMIN_PASSWORD to a unique random password of at least 20 characters before starting to enable /admin. Without configuration the public pages work and email submissions report unavailability. Run `npm test` for isolated HTTP checks without sending mail.

## Source map

- server.js handles routing, authenticated editing, media, email, rate limits, sitemap and robots.
- src/views.js renders public pages. src/studio.json contains values, process steps and reasons to choose Reckon.
- content.json seeds the initial collections. After the first save, DATA_DIR/content.json takes precedence. Images uploaded by editors live alongside it. Never put this directory in Git.
- src/admin.html and public/editor.js provide the studio editor. public/app.js controls the mobile menu, gallery, filters, enquiry and optional analytics. Responsive styles are in public/style.css, public/design.css, public/editorial.css and public/identity.css.
- src/practice.js contains the About page introduction and grouped Services index. Edit the service groups there when changing the catalogue.
- src/features.js renders the hero, interior detail viewer, service panels and consultation drawing. src/editorial.js holds the journal, studio principles and footer. src/identity.js supplies the monogram, favicon, project index and team profiles.
- public/fonts includes local typefaces and their SIL Open Font Licenses. Keep public/touch-icon.png in sync when editing the vector mark.
- public/images contains 20 owner-supplied Reckon project renders optimised as WebP, plus supporting illustrative process imagery. Portfolio titles use the owner-supplied project folder names where confirmed; dates, addresses, areas and construction completion are not asserted. No third-party theme or paid typefaces are used.

## Static design review

Run `node export.mjs` to generate a local preview of the seed content in `dist/`. Serve that directory at the root of a static server. Regenerate from an empty output directory after removing or renaming entries. This preview disables enquiries and omits the editor. Use the Node server for the live site.

## Studio editing guide

Visit /admin in a private window over HTTPS. The username is **studio**. Use the secret set by the hosting administrator. Close the private window when finished to clear browser authentication. Use one editor at a time. Publishing replaces all collections with the open draft.

1. Select projects, services, insights, team or reviews. Expand an entry or choose New entry. All require a distinct name/title and description. Existing projects can preserve their URLs with the optional slug field; renaming other entries changes their page URLs.
2. For a project, enter category, location, area if known, style, materials and scope. Set credit to Designed by Reckon, Constructed by Reckon or Designed and constructed by Reckon as appropriate. Choose Proposed, Under construction or Completed. Keep illustrative concepts flagged. Filters use the values on existing entries.
3. Upload a JPEG, PNG or WebP up to 5 MB as cover. Add gallery images one at a time in viewing order, including paired before/after views where appropriate. Uploads are public immediately. Publish to attach them. Use a public Instagram reel/post, Facebook video or TikTok video permalink in the video field. Platform restrictions may prevent embedding.
4. For team profiles use the name as title and role as designation. Set alt text to match each image. The contacts map in src/views.js ties phone numbers to names on the contact and consultation pages and in the footer. Team profiles omit phone numbers. Update the map when renaming a contact. The home service highlights also use collection order.
5. For reviews use a consented attribution and the approved quote. The section stays hidden while empty. Select Publish changes and check the public page.

## Hosting and handover

Use a single persistent Node process behind an HTTPS reverse proxy. Set ORIGIN to the exact public origin without a trailing slash. Keep the app port private. Use TRUST_PROXY=1 only if the proxy overwrites X-Real-IP and direct access is blocked. Set a request size limit of 6 MB at the proxy. Rate limits are per process. Use a persistent writable DATA_DIR. Ephemeral functions will lose edits.

Configure RESEND_API_KEY and MAIL_FROM with a verified sender. Both forms send to reckonak11@gmail.com. Test a real submission including an attachment and confirm inbox receipt before launch. Files are forwarded without permanent application storage. File signature checks do not scan for malware. Enable provider attachment scanning. Confirm the office pin, currently a stadium area query.

Set SEARCH_VERIFICATION for the Google verification meta tag and submit /sitemap.xml to Search Console. Set GA_ID to a G- measurement ID to enable optional analytics via footer opt-in. Check privacy and terms with the owner before publishing.

Schedule an encrypted daily volume snapshot or run the following on the host using cron, adjusting paths. Keep backups outside the web root with restricted permissions. Copy to company-owned off-site storage and test restoration.

```sh
umask 077
tar -czf "/private/backups/reckon-$(date +%F).tar.gz" -C /srv/reckon data
```

To restore, stop the process, retain the existing directory, extract the snapshot into an empty directory, point DATA_DIR to the restored data folder and restart with the matching Git revision.

### Before public launch

Approve staff bios and add actual portraits. Replace or retain clearly labelled concepts separately from verified work. Confirm credits, permissions, locations, reviews and social video links. Check mobile and desktop layouts and test external integrations. Keep domain, DNS, TLS, hosting, sender, Google accounts and backup ownership with Reckon. Share credentials by password manager. Hosting, renewal fees, support dates and maintenance costs require company agreement. No live infrastructure or paid plans are provisioned by this repository.

