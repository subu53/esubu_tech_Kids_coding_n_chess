# SEO work log — Esubu Tech Academy

For any tool or person picking this up. Records **what changed, why, and what is still open**.
Last updated: 15 December 2026.

---

## 15 Dec 2026 (later): Academy and Tech Solutions redesign

**What changed**
- Logos: the lightning emoji is gone from every Academy and Tech page. Academy pages, blog posts, blog share images and signup use the Academy star mark (new transparent cut-outs in `assets/brand/`). Tech Solutions, free site check and 404 use the phoenix.
- /academy/, /academy/method/ and /academy/fees/ rebuilt on `/academy/academy.css`, the exercise-book system the signup page and blog already used (Bricolage Grotesque, Caveat for red-pen notes, ruled paper, chessboard squares, yellow highlighter). Inter, Nunito, Font Awesome and `styles.css` no longer load on these pages. All prices, schedules, sources, schema and fingerprint phrases kept. Copy cleaned of em dashes and banned words. The "Call us" card and the dead social links (href="#") were removed.
- /academy/signup/ now links the shared `academy.css` (same rules as before, moved out of the page). Only the logo and og:image changed.
- Blog: `tools/blog/build.py` header, footer, schema logo and cover bar now carry the Academy mark. Rebuilt all 34 posts and share images with `--covers`.
- /techsolutions/ rebuilt on `company.css` with a "We're stuck on" router, the six systems with demo presets, consulting, reasons, process and a WhatsApp demo form (same message format as before). Removed an unattributed testimonial, the unsourced 60% / 28% / 3.1M / 7.4M statistics, and the client name in "Smart Legal ERP" (now "Law firm system").
- 404 rebuilt on `company.css` with links to all four sections.
- Sitemap lastmod updated for the Academy and Tech pages.

**Still open**
- /healthyliving/ (supplements page) still has the old lightning header. /techsolutions/invoice_data_generation/ keeps its own design.

## 15 Dec 2026: homepage and /ai/ redesign

**What changed**
- Homepage rebuilt as the company front door: problem-led hero ("Tell us where your business is stuck") with a "We're stuck on" router to /ai/, /techsolutions/, the free site check and the contact form. The Academy now has its own entrance block with the academy logo, instead of equal billing with B2B work.
- One founding date everywhere: 2015 (removed "15+ years" and "online since 2008"). Removed the unsourced 7.4M SME / under-30% figures, the 1.3M community stat and the two quotes credited to Esubu Tech itself.
- Phoenix logo on both pages (was the lightning emoji, and the academy star in the homepage hero). Brand palette only: removed #111/#08140D near-blacks, #1A6B45 and the old Material green #2E7D32 header shadow (script.js, so every page benefits).
- Both pages now load `/assets/css/company.css` and one self-hosted variable font (Archivo, 92 KB woff2, preloaded) instead of Google Fonts Inter + Nunito, Font Awesome and the 4,300-line `styles.css`. Icons are an inline SVG sprite. Fewer render-blocking requests should help LCP.
- /ai/: hero "We're stuck on" box carries the visitor's sentence into the form. Form shows 6 fields, the other 7 fold under "Add more detail (optional)". Payload keys sent to the Apps Script endpoint are unchanged. All three case cards now have a next step. Removed gradients, all-caps labels, arrow icons and emoji.
- Homepage contact form gained a "What is stuck?" message field (WhatsApp hand-off as before) and now uses sammy@esubutech.online.
- Title, meta description, Open Graph (new og-home.png / og-ai.png), Organization schema (phoenix logo, foundingDate 2015, founder sameAs LinkedIn) updated. Sitemap lastmod for / and /ai/ set to 2026-12-15. llms.txt summary updated.

**Still open**
- Other pages (techsolutions, free-site-check, 404) still use the lightning-emoji header and © 2025 footers.

## How this site is built (read before editing)

- **Host:** GitHub Pages, custom domain `esubutech.online` (see `CNAME`).
- **Deploy is BRANCH-BASED, not Actions.** Pages `build_type` is `legacy`, source `main` / root. **Push to `main` and Pages rebuilds by itself — no workflow needed.** `.nojekyll` is present, so files are served verbatim.
- **`deploy.yml` is dormant.** It is valid but it is *not* the deploy path. Don't delete it — if Actions is restored, Pages can be switched back to `build_type: workflow`.
- **Actions is blocked on this account** by a billing lock ("The job was not started because your account is locked due to a billing issue"). An Actions deploy fails with **0 steps and no logs** — that symptom means billing, not a code bug.
- **The repo is public** (made so on 12 Nov 2026 to keep Pages on the free plan). Full 118-commit history was scanned for credentials before the switch: clean. Don't commit secrets — they would now be world-readable.
- **The blog is generated, not hand-written.** Source of truth is `academy/blog/_posts/*.md` + `tools/blog/build.py`. Running the script rewrites:
  - `academy/blog/index.html`
  - `academy/blog/<slug>/index.html` (30 posts)
  - `academy/blog/feed.xml`
  - blog entries inside `sitemap.xml` (it deletes and re-adds only blog `<url>` blocks — the rest of the sitemap is left alone)
- **Never hand-edit `academy/blog/<slug>/index.html`.** Rebuild instead. (`tools/blog/README.md` has the authoring notes.)
- **Rebuilding needs `markdown` and `pyyaml`,** which are not installed system-wide. They were extracted into `site-work/pylibs` (outside this repo) from wheels. To rebuild:

  ```powershell
  $env:PYTHONPATH = 'C:\Users\User\OneDrive\Documents\deepseek-harness\default-workspace\site-work\pylibs'
  python tools/blog/build.py
  ```

  If that path is gone, `pip install markdown pyyaml` into any venv works.
- **Validation:** `node validate-repo.mjs <repo-root>` checks every internal link resolves, every JSON-LD block parses, the sitemap matches real files, and canonicals exist. It lives in `site-work/` (outside this repo) and reports `PASS: 0 problem(s)` as of the last commit.

---

## Done

### 16 Nov 2026 - blog batch 4 (5 posts) and two clean-ups

- **Five new posts**, all from `_posts/` and rebuilt with `build.py --figures --covers`:
  `laptop-for-kids-coding-kenya`, `keep-child-safe-online-kenya`, `chess-tactics-for-kids`,
  `scratch-project-ideas-for-kids`, `how-to-write-chess-notation`. 35 posts live.
- **`teenagers-betting-maths` retired** (owner rule, 3 Nov: no betting or gambling topics, even as a teaching hook).
  Source, figures and cover deleted. `academy/blog/teenagers-betting-maths/index.html` is now a hand-written
  `noindex` stub with a meta refresh to `/academy/blog/` (Pages has no 301s). `build.py` does not delete stale
  folders, so leave the stub in place.
- **One-to-one wording carried into 15 older posts**: "which group fits" became "which level fits", and the few
  body lines describing group sessions now match the fees page ("Capped at 15. One-to-one while numbers are small").
- **Search Console, 13 Nov:** `/academy/blog/` and the posts were "Discovered, currently not indexed", never crawled.
  `/academy/` was last crawled 8 Oct, before the blog existed. Owner requested indexing for the homepage,
  `/academy/` and `/academy/blog/`.

### 12 Nov 2026 — provenance markers (because the repo is now public)

Every one of the 41 HTML pages now carries **two** invisible source-only comments:

```
<!-- © 2025 Esubu Tech · esubutech.online · proof-of-origin ESB-2F7C91A4 · page:/academy/method/ -->
```

One immediately after `<meta charset>` and one immediately before `</body>`, so stripping a single marker is not enough. Invisible to visitors and to search engines, but present in `view-source` and in any fetch.

- **`tools/provenance.mjs`** — stamps/re-stamps every hand-written page. Idempotent: existing markers are replaced, never duplicated. Run `node tools/provenance.mjs .` from the repo root after adding a page.
- **`tools/blog/build.py`** — emits the same markers for all generated blog pages, so a rebuild cannot drop them. Blog page paths are derived from the slug, `/academy/blog/` for the index.
- **`tools/verify-origin.mjs`** — the detector. `node tools/verify-origin.mjs https://suspicious.com` returns ORIGINAL, COPY — PROVEN (markers retained), SUSPECTED COPY — markers stripped (two or more distinctive phrases survive), or NO EVIDENCE.
- **`NOTICE`** — ownership terms: public readability is not a grant of rights, and the markers are named as copyright notices rather than advertising.

**What this can and cannot do.** GitHub does not report clones, so nobody can be alerted when the repo is copied. What the markers do is make a copy *provable* when it appears online. A copyist who leaves the comments in has handed over the evidence; one who strips them can still be caught by fingerprinting the wording.

### 12 Nov 2026 — outage: site returned 404, now restored

**Symptom:** every URL, including `esubutech.online/`, served GitHub's "There isn't a GitHub Pages site here".

**Cause chain:**
1. GitHub Student Developer Pack expired → account dropped from Pro to Free.
2. Pages is a Pro feature for **private** repos → GitHub unpublished the site.
3. A failed billing charge then **locked the account for Actions**, so the `deploy.yml` deploy path could not run either (jobs failed with 0 steps and no logs).

**Fix applied:**
- Repo made **public** (Pages is free for public repos). Scanned all 118 commits for credentials first — no keys, tokens or sensitive filenames in history.
- Pages reconfigured to **branch deployment** (`build_type: legacy`, `main` / root), which does not need an Actions runner and therefore works despite the account lock.
- Custom domain and `HTTPS enforced` re-confirmed.
- Rebuild triggered with an empty commit → build `2439d8d` succeeded → all pages verified 200.

**Verified after restore:** home, academy, fees, method, signup, blog index, a blog post, supplements page, sitemap (39 URLs) and styles.css all 200; fee page shows the price and till; method page shows the timeline and evidence block; no group-size claims remain; supplements still `noindex`; emoji intact; no mojibake.

**Standing risk:** until the billing issue is resolved, Actions will not run. Branch deployment is unaffected, so normal content edits and pushes will publish fine. If someone later re-enables `build_type: workflow` without fixing billing, **the site will go down again** — that is the one setting not to touch.

### 12 Nov 2026 — commit `d0a26b9` (PR #6)

- **New `/academy/fees/` page.** Targets *"how much do coding and chess classes cost in Nairobi"*. KES 12,000/month and ~KES 1,000 a class in the first 150 words, M-Pesa till 680985, what the fee includes, the per-hour comparison, the week-three objection, and a sentence a parent can repeat at home. FAQPage + BreadcrumbList schema, self-canonical. 1,199 words.
- **`sitemap.xml`:** added `/academy/fees/`, removed `/healthyliving/`. 38 URLs.
- **`/academy/`:** linked to the fee page from nav, the fee detail box and the pricing card (4 links).

### 12 Nov 2026 — commit `16f6606`

- **All 30 blog posts link to the fee page** — soft CTA reads "How applying works · What it costs", pointing at `/academy/fees/?from=<slug>`, matching the existing signup attribution.
- **`tools/blog/build.py`:** new `fees()` helper so a rebuild reproduces it.
- **Homepage:** `Organization` + `WebSite` JSON-LD added (it had none).
- **`/academy/`:** `EducationalOrganization` now declares `parentOrganization`.
- **Canonicals** added to `/techsolutions/` and `/datascience/`.
- **`404.html`:** `noindex, follow`.

### 12 Nov 2026 — commit `6044a43`, merged as `6f36f22`

- **One-to-one published as the format** (owner decision). 45 files:
  - `/academy/`: meta description, Class Size box, pricing card
  - `/academy/signup/`: 15 replacements — meta + og descriptions, fee-table row "Group → Class", the "never more than 15" band, ability/age paragraphs, and every "group" reference now reads "level"
  - 10 posts: `invite_text` front matter de-grouped
  - `build.py`: default soft CTA now "one child per session"
- **Signup page** gained a "Not ready to fill in a form?" block linking three parent posts + the fees page; footer now links Fees.
- **Blog rebuilt from source** with `markdown` + `pyyaml`.
- Verified live: 0 residual "up to 15" / "max 15" strings, 0 broken links.

### Supplements wing hidden (owner decision)

`/healthyliving/` is `noindex, nofollow`; removed from the sitemap and from all navigation. Deliberately **not** blocked in `robots.txt` — a Disallow would stop crawlers seeing the noindex, which is the opposite of hiding it. Owner is moving the shop to its own domain.

---

### 12 Nov 2026 — method page

- **New `/academy/method/`** — "Test, build, review". Three stages, in the order they happen: find out what the child already believes, build from a blank screen, then review the mistake out loud. Grounded in Papert/Resnick constructionism and MIT Scratch's learning spiral, both linked. FAQPage + BreadcrumbList schema, self-canonical.
- **Teaching strategy added above the stages:** "First we loosen the ground." Nothing grows in hard soil — a child who is afraid of being wrong will not take in a concept however clearly it is explained, so the first job is loosening (small wins, permission to break things, no marks attached) before the ideas arrive in order, each resting on the last.
- **Process strip** shows the full shape: Loosen → Test → Build → Review → Grow. Deliberately unnumbered so it does not compete with the numbered stages below.
- **Two outcomes** named explicitly: *Project-focused* (every stretch ends in a finished game) and *Tournament-ready* (a child can sit at a board, record the game and return after a loss).
- **Mobile:** custom CSS carries its own breakpoints — the process strip and outcome cards stack to one column under 640–720px, stage cards lose padding and reflow their heading. The hero's floating cards are already hidden below 900px by `styles.css`.
- **Typography corrected.** The site's real system is `body { Nunito }` but headings are explicitly `Inter` (~31 rules). The page's scoped CSS had headings in Nunito, so they clashed with every other heading on the site. All scoped heading declarations on `/academy/method/` and `/academy/fees/` now use Inter. Each page uses exactly one font family in its own CSS.
- **Credibility block added:** who is in the room. Founder credentials (BSc Data Science KCA University; MSc AI, Open University of Kenya, ongoing; co-founder of Soko Huru) and the hiring standard — bachelor's degree as the floor with a preference for BSc, and an education background must carry a science or mathematics specialisation. Phrased honestly: the founder teaches every session now, and the standard is written down for when teachers join. `Person` schema added to the page's `@graph`.
- Deliberate omissions: nothing about testing at scale, product research or future plans. The page describes practice only. It ends with a "what we don't publish" note about the sequence itself — intrigue without a false claim.
- Linked from academy nav (desktop + mobile), fees page nav, and its own footer. Added to `sitemap.xml` (39 URLs).

### Repo settings changed

- **Pages `build_type` switched from `legacy` to `workflow`.** Both a branch build and `deploy.yml` were publishing on every push, and the legacy one had started failing. Now there is one publisher. If Pages ever looks stale, check this setting first.

---

## Not done yet

| # | Item | Status | Blocked by |
|---|---|---|---|
| 1 | `/academy/holiday-camp/` | **Cancelled** — owner wants CTAs pointed at signup instead | — |
| 2 | `/academy/students/` | **On hold** — owner is deciding whether to ask parents for recording consent. No names, quotes or photos go live without it | Owner |
| 3 | `/academy/method/` | **Done** — live | — |
| 4 | `/academy/curriculum/` | Not started — `chess-coding-curriculum/` in the workspace can seed it | Owner review |
| 5 | `/academy/faq/` | Not started — assemble from the FAQ already on the signup page | — |
| 6 | `/academy/chess/` + `/academy/coding/` hubs | Not started — the 30 posts have no parent page | — |
| 7 | Answer-first rewrites of the 10 highest-traffic posts | Not started | Owner review of the voice |
| 8 | Swahili pages (`/sw/chess/`, `/sw/coding/`) | Not started | — |
| 9 | YouTube (strongest correlate of AI visibility in the largest study available) | Not started | Owner filming |
| 10 | Google Business Profile | **Not applicable** — online-only, not eligible | — |
| 11 | `llms.txt` | **Do not build** — 97% never fetched; Google ignores it | — |
| 12 | Fee page claims | Registration fee: **confirmed none** (12 Nov). Missed-class wording: **still unconfirmed** | Owner |
| 13 | Legacy `pages build and deployment` workflow | **Done** — Pages switched to Actions-only | — |

---

## Decisions recorded

1. **One-to-one is the published format.** Groups return as staff are added; the fee page states "Capped at 15. One-to-one while numbers are small."
2. **Supplements shop is coming off the domain.** Noindex until it has its own domain.
3. **Holiday camp page deprioritised** in favour of driving everything to signup.
4. **No public R&D narrative.** The method may be described publicly, but never as "we are testing on children before scaling" — a parent does not want to be a guinea pig. Any method copy must describe practice, not experiments.
5. **No invented testimonials.** See below.

---

## Note on the evidence base

The strategy came from a teardown of `heyvisibly.com` and a 2026 evidence brief on AI citation. Two findings worth remembering before adding features:

- **Price pages are the most repeated traffic winner** across every case study that company publishes — and almost no Nairobi provider has one. That is why `/academy/fees/` came first.
- **Schema does not measurably increase AI citations.** The best causal test (Ahrefs, matched difference-in-differences, 1,885 pages vs 4,000 controls) found no uplift. Schema was added for entity clarity and rich-result eligibility, not as a growth lever. Do not sell it as one.
- **Do not build:** `llms.txt`, word-count targets, FAQ/HowTo schema for rich results (both rich results are dead), bulk "chunking" rewrites.


---

## 30 Nov 2026: free site check page

- New page `/techsolutions/free-site-check/` (self-contained HTML, inline CSS, local Bricolage font, no Google Fonts call).
- Target terms: "free website audit Kenya", "free SEO audit Nairobi", plus per-industry variants. Service + FAQPage schema in the head.
- One page serves every industry: `?for=clinics|dental|schools|law-firms|hotels|restaurants|real-estate|retail`. Canonical always points to the base URL, so variants don't compete in search. Add industries in the `INDUSTRIES` object.
- `?ref=` (or `utm_source`) is sent with each request to show the channel.
- Form posts to FormSubmit, emailed to `sammy@esubutech.online` (first request triggers a FormSubmit "confirm" email there; click it once). WhatsApp fallback if sending fails. GA4 event `generate_lead` with `form: site_check`.
- Linked from the Tech Solutions nav (desktop + mobile) and added to `sitemap.xml`.
- Open: request indexing in Search Console after merge.
- v2 (30 Nov 2026): rebuilt around the buyer shortlist. Keyword "free website audit" now in the H1 (kicker span), answer-first "What is a free website audit?" block for AI search, WebPage + BreadcrumbList + Person + Service + FAQPage schema, cities and industries named in static HTML. Static industry options and a no-JS FormSubmit action, 3-second time gate on the AJAX path, WhatsApp start link beside the form and tappable numbers in the close and footer. Only name, business, link and WhatsApp are required.
- Site-wide: favicon.png cut from 279 KB to a 180 px palette PNG. Added /llms.txt describing the site for AI crawlers.
- Open: after the first FormSubmit confirmation, swap NOTIFY_EMAIL and the form action for the random alias FormSubmit emails you, so the address leaves the page source.
- v4 (30 Nov 2026, design review): page palette refined off stock Material: pine #1E7A4F, deep forest #11241A / #0F3D27, oxblood #A6362B / #7E2620, bone #F2E7CF, paper #FBFCF9, mist #EEF2EA. CTAs are green (the win), red is kept for the losing state and the close wall. Neon mint and the hero gradient removed. Kicker set in Bricolage. Colour-blind cues on the mock: hollow red pin with "▼ Page 2" today, filled green pin with "✓ Top result" after. Journey icons moved off the old navy. Open: roll the same tokens into /styles.css so the rest of the site matches.
- Site-wide palette (30 Nov 2026): styles.css tokens and inline colours on /, /techsolutions/, /datascience/ and 404 moved from stock Material to the audit page's palette (pine 1E7A4F / forest 0F3D27, oxblood A6362B / 7E2620, bone F2E7CF in place of mint 69F0AE, dark grounds 11241A / 0B1A12). rgba() variants mapped too. Left alone on purpose: the academy pages (own kids sub-brand tokens), /healthyliving/ and the invoice tool, plus non-brand colours (WhatsApp green, oranges).
- Academy palette (30 Nov 2026): academy pages, blog.css, all 30+ generated blog posts and the blog generator templates (tools/blog/build.py, figures.py) moved to the same green and red: green 1B5E20 to pine 1E7A4F, green-2 to 0F3D27, ink 173A2A to 11241A, red C8102E to oxblood A6362B, brand red D32F2F to B23A2E. Yellow accents kept. Existing blog card PNGs keep the old colours until the next build.py run re-renders them.
- Form backend (30 Nov 2026): FormSubmit replaced by a Google Apps Script web app owned by esubumedia@gmail.com (project "Esubu Tech site-check form"). Each request adds a row to the Leads tab of the "Esubu Tech site-check leads" Google Sheet and emails sammy@esubutech.online. FormSubmit was unreachable from the owner's network. Payload is x-www-form-urlencoded with _ajax=1; the no-JS form posts to the same URL and gets an HTML thank-you. WhatsApp numbers are sent with spaces so Sheets keeps the plus sign. Script source: tools/site-check/apps-script.gs.
