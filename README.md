# Kalaread Consulting · Website

Static, dependency-free homepage for Kalaread Consulting, built on the locked **Verdict** visual system (*Swiss Clinical Verification Instrument*, locked 08/12/2026). Plain HTML, CSS and JavaScript: no build step.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```sh
npx serve .
```

## Deploy

Works as-is on GitHub Pages, Netlify, Cloudflare Pages or any static host. Put Cloudflare (or equivalent) in front of the custom domain to set HSTS, CSP and security headers.

## Structure

| Path | What it is |
|---|---|
| `index.html` | Homepage: hero, outside-in method, services, monitoring, proof, partners and contact |
| `privacy.html` | Privacy page: what we collect, why, who receives it and how long we keep it. Update it before adding analytics, forms, a newsletter or any new outside service |
| `assets/css/style.css` | Verdict design system styles. Colours, typography and radii are tokens at `:root` |
| `assets/js/blocks.js` | The moving blue squares (canvas). One still frame under `prefers-reduced-motion` |
| `assets/js/alerts.js` | The monitoring picture: one square for each of the 6,419 alerts. Plays once; still under `prefers-reduced-motion` |
| `assets/js/main.js` | Mobile menu, active section in the menu, footer year |
| `assets/fonts/` | Switzer in four weights, unmodified from Fontshare (ITF Free Font License, which allows hosting on our own website; no subsetting or converting) |
| `assets/img/logo/` | Official Botanical-Node K SVG tiles, standalone marks and horizontal lockups. The name is drawn in Switzer as shapes, so the files need no font |
| `favicon.*`, `apple-touch-icon.png`, `android-chrome-*.png`, `site.webmanifest` | Complete official favicon & PWA icon kit |

## Design system (Verdict v1.1)

- **Palette:** Optical White `#FFFFFF` (45%), Technical Grid `#F5F6F8` (20%), Hairline Rule `#DCE0E8`, Carbon Ink `#0B0E14` (20%), Cool Graphite `#525A69`, Official Verification Cobalt `#1D4BFD` (5% on light; `#7CA0FF` on dark), Pass Emerald `#0E8A5F` (1% binary verified/pass status).
- **Type:** *Switzer* (400–700, tabular numerals) for everything, served from `assets/fonts/`.
- **Motion:** slow drift of the blue squares (`assets/js/blocks.js`), paused off screen. Still under `prefers-reduced-motion`.

## Before January 2027 launch

- [x] **Name & Brand.** Final name locked as **Kalaread Consulting** (08/12/2026); Verdict Brand Guidelines v1.1 and Official Botanical-Node K logo kit applied.
- [x] **Contact.** The closing link (`data-contact` in `index.html`) opens `cal.com/kalaread-consulting` in a new tab. Add qualifying questions + UTM before launch.
- [ ] **Case studies.** Work section shows public research (`CVE-2025-49618`) and environment profiles. Client cases require explicit written consent, anonymised, without contract values or architecture details.
- [ ] **Imagery.** Replace hot-linked Unsplash photos below with self-hosted, EXIF-stripped WebP/AVIF assets and real partner portraits before launch.
- [ ] **Facts.** The 48-hour External Perimeter Test and `CVE-2025-49618` are the only specific claims on the page. Keep any new figure verifiable.

## Graphics (Proprietary K-Branch & Vector Topology SVGs)

| Section | Photo ID |
|---|---|
| Hero, rack cabling | `photo-1683322499436-f4383dd59f5a` |
| Approach, network switch | `photo-1680691257251-5fead813b73e` |
| Watch tile, server rack | `photo-1762163516269-3c143e04175c` |
| Work, research: cloud router | `photo-1691435828932-911a7801adfb` |
| Work, code-review engine: silicon wafer | `photo-1587845323226-bad89242c735` |
| Work, software houses: code on a laptop | `photo-1489875347897-49f64b51c1f8` |
| Work, large organisations: switch ports | `photo-1682559736721-c2e77ff4c650` |
| Contact, Earth at night from orbit | `photo-1451187580459-43490279c0fa` |

## Official Logo

Mark: **Botanical-Node K**, white branching-node K on an official `#1D4BFD` square tile (`1240×1240`, corner radius `47`), plus inverse, monochrome and standalone marks in `assets/img/logo/`. Full high-res PNG exports (512–2048 px) and Brand Guidelines v1.2 live in Google Drive (`Kalaread / Brand & Assets`).
