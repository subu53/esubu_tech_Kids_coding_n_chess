# Esubu brand assets

Two brands, two logos. Don't mix them.

| Brand | Use for | Logo file |
|---|---|---|
| **Esubu Tech** (company: SEO, AI search, data, Tech Solutions) | homepage, Tech Solutions, Data Science, free website audit, client decks, reels and posts about the business | `esubu-tech-logo.png`: the green-to-red phoenix with "ESUBU TECH / Rising, Always." Transparent background, dark wordmark, so place it on a light surface. On dark backgrounds use `esubu-tech-phoenix-mark.png` (phoenix only) with the name set in white. |
| **Esubu Tech Academy** (kids coding and chess) | /academy pages, academy blog, parent-facing posts | `esubu-tech-academy-logo.jpg`: the green and red star/arrow mark with "ESUBU / TECH ACADEMY". The same file also lives at `/esubu-logo.jpg`, which the academy pages reference. |

Palette (both brands): pine #1E7A4F, deep green #0F3D27, forest ink #11241A, oxblood #A6362B, deep oxblood #7E2620, bone #F2E7CF, paper #FBFCF9, mist #EEF2EA. Green is the win and the action, red is the problem and urgency, bone is the highlight on dark. The academy keeps its yellow accents.

## Web files (added 15 Dec 2026)

- `esubu-tech-phoenix-mark-96.webp` / `.png`: small phoenix mark for the nav and footer of the company pages (homepage and /ai/). It sits on light backgrounds only, since the green wings disappear on deep green.
- `og-home.png`, `og-ai.png`: 1200x630 share images for the homepage and /ai/.
- Company pages use `/assets/css/company.css` and the self-hosted Archivo font in `/assets/fonts/` (SIL Open Font License, see `Archivo-OFL.txt`). Academy pages keep `styles.css`.
- `esubu-tech-academy-mark-96.webp` / `.png` and `esubu-tech-academy-logo-480.webp` / `.png`: transparent cut-outs of the Academy star logo, for light backgrounds. On the dark footer the mark sits on a white rounded tile.
- `og-academy.png`, `og-tech.png`: share images for /academy/ and /techsolutions/.
- Academy pages (/academy/, /method/, /fees/, /signup/) share `/academy/academy.css`, built from the signup page's exercise-book styles. The blog keeps `blog.css`; its header, footer and share images come from `tools/blog/build.py`.
