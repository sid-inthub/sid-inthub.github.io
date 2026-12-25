# CLAUDE.md — sid-inthub.github.io (the build page)

A Jekyll site on GitHub Pages, live at https://sid-inthub.github.io/. Since 2026-12-25 it is **the build page**: one short page for people who read code, on how Sid's three SaaS products are built. Everyone else is sent to the main site, sid.inthub.com.au (`sid-inthub-profile`, Next.js), the active personal-profile codebase.

See `ARCHITECTURE.md` for the system design and `README.md` for the intro. **Rules by path are in `.claude/rules/`**: read `copy-and-facts.md` before changing any word or number, and `look-and-picture.md` before changing the styles, the script or the picture.

---

## Repo posture

- **Maintenance only.** No redesign, no theme migration and no new section without an explicit ask.
- **Confirm scope before editing.** Most "update my profile" or "improve the site" requests belong in `/Users/sid/WS/IntHub/inthub/sid-inthub-profile`, not here. Ask if the intent is unclear.
- **One home for each thing.** Roles, skills, certifications, experience and the project stories live on the main site. This page had them until 2026-12-25; don't bring them back.
- **The explicit asks so far**, each lifting the rule for that piece of work only: 2026-09-26 keep and refresh (not redirect, not delete: closed); 2026-11-18 design direction A; 2026-12-22 the Graphite dark theme (Profile roadmap PF31); **2026-12-25 rebuilt as the build page**, the GitHub view of option D (PF32; Sid's Q-HEADLINE, Q-DECISIONS, Q-KEEP, Q-TITLE, Q-OLDFILES and Q-PUBLIC, all A).
- **The standing rule is unchanged: content refreshes only, no further redesign without an explicit ask.**

---

## Stack

- **Jekyll 3.9** + **`pages-themes/minimal@v0.2.0`** as a remote theme (nothing of it shows: the layouts and CSS are local). kramdown.
- **Plugins:** `jekyll-remote-theme`, `jekyll-seo-tag`. No others: the forwarding pages are hand-written.
- **Build/Deploy:** GitHub Pages via `.github/workflows/jekyll-gh-pages.yml` (`actions/jekyll-build-pages` → `deploy-pages`).
- **No AWS, no S3, no CloudFront.** Don't propose AWS migrations unless explicitly asked.
- **No tests, no lint.** The GitHub Pages build is the only gate; check a change with a local build first.

---

## Site structure

- `index.html`: the page, six sections. **`.html`, not `.md`**: the Markdown step would touch the inline picture.
- `_data/page.yml`: all copy, each line with its source, and `moved` (where each section of the old page went).
- `_includes/`: `head.html` (fonts, CSS, the theme script, SEO), `header.html`, `footer.html`, `diagram-ship.html` (a copy of the main site's picture).
- `_layouts/default.html` (the page) and `_layouts/forward.html` (a page that only forwards).
- `view-architecture.md`, `view-product.md`: served at `/architecture/` and `/product/`; each forwards to the same view on the main site. Never name a page `architecture.md`: this Mac's filesystem ignores case, and that name overwrites `ARCHITECTURE.md`.
- `assets/css/main.css`: the only stylesheet a page loads (`styles.css` is legacy, linked by no page). `assets/js/main.js`: the theme switch and old-link forwarding.
- `assets/images/`: the share pictures (`share-card-graphite.png` in use; `share-card.png` for links already shared) and two photos no page shows.
- `_config.yml`: title, description, plugins, the share picture, and `exclude` (README.md and ARCHITECTURE.md are not served; in Jekyll 3 the list replaces the defaults, so it names those too).

### Where to edit what

| Change you want to make | File |
| --- | --- |
| Any sentence, number, link or status | `_data/page.yml` (after facts.md) |
| The order or markup of the sections | `index.html` |
| The picture | `_includes/diagram-ship.html`, copied from the main site |
| Header links, theme switch, footer | `_includes/header.html`, `_includes/footer.html` |
| Title and description in search and tabs | `_config.yml` |
| Colours, spacing, layout | `assets/css/main.css` (tokens: the main site first) |
| Where an old link or view is sent | `moved` in `_data/page.yml`; `view-*.md` |

---

## Branch model (this repo only)

- **`aidev`** is the working branch: all commits land here first. **`main`** deploys (a push to it triggers the Pages workflow).
- **No `dev`/`test` tier** and no `auto-promote-pr.yml` workflow. Sid opens the PR `aidev` → `main` and merges it.
- "Commit and push" means **`aidev` only**. Never push to `main`; never open or merge the PR without explicit instruction.
- **Claude cannot push this repo** (its token is for the INTHUB organisation; this repo belongs to the `sid-inthub` user). Commit, and say at plan time that the push, the PR and the merge are Sid's.

---

## Local development

```bash
bundle install                    # one-time, after Gemfile changes
bundle exec jekyll serve          # http://localhost:4000 with live reload
bundle exec jekyll build          # one-shot build into _site/
```

- **On Sid's Mac the installed gems are broken**, and the M1 Max has Ruby 4, which Jekyll 3.9 refuses. What works: `~/.rubies/ruby-3.4.1`, a scratch `GEM_HOME`, a scratch copy of the repo without `Gemfile.lock`, and a scratch `--destination`.
- `Gemfile.lock` is tracked for local-dev reproducibility. **GitHub Pages ignores it** and resolves its own gem versions.
- `_site/`, `.jekyll-cache/` and `.ruby-lsp/` are gitignored. Never commit build output.

---

## What NOT to do

- Don't add Tailwind, a JS bundler, a plugin or any other dependency without asking Sid.
- Don't replace `pages-themes/minimal`, and don't add AWS / Terraform / S3 / CloudFront integration.
- Don't add tests or lint config "just because".
- Don't put copy in a template, and don't bring back skills, certifications, experience, role cards or a bio.
- Don't delete a file without Sid's word (`git rm` included).
- Don't put a pipe `|` in a `title` or `description` (the reason is in `.claude/rules/copy-and-facts.md`).

---

## When to escalate / switch repos

If the request is really about the main site, stop and ask:

> "This is the GitHub build page. The profile site (`sid-inthub-profile`, live at `sid.inthub.com.au`) is the active personal-profile codebase. Should I switch over to that repo for this change?"

For infra, AWS or contact-form work: **`inthub-infra`** (Terraform), **`inthub-serverless`** (the corporate site's contact form) and **`website-inthub`** (the corporate site). None is used by this site.
