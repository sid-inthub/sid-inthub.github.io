# sid-inthub.github.io — the build page

A short page for people who read code: how **Siddharth Shanmugam** builds four SaaS products (CliqMenu, CliqHours, CliqBooks and Kidrota) with AI agents. His profile, skills and project stories are on his main site, [sid.inthub.com.au](https://sid.inthub.com.au).

Built with **Jekyll** and deployed via **GitHub Pages**.

- **Live:** https://sid-inthub.github.io/
- **Status:** maintenance. Rebuilt as the build page on 2026-12-25; before that it was a portfolio page with skills, certifications and experience tabs, which now live on the main site ([`sid-inthub-profile`](https://github.com/INTHUB/sid-inthub-profile), Next.js).

For the system design, see [`ARCHITECTURE.md`](ARCHITECTURE.md). For Claude Code working agreements, see [`.claude/CLAUDE.md`](.claude/CLAUDE.md).

## Local development

### Prerequisites

- Ruby 3.x (not 4: Jekyll 3.9 refuses it) and Bundler

### Setup

```bash
git clone https://github.com/sid-inthub/sid-inthub.github.io.git
cd sid-inthub.github.io
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000.

## Where to edit what

| Change | File |
| --- | --- |
| Any sentence, number, link or status | `_data/page.yml` |
| The order or markup of the sections | `index.html` |
| The "how a change ships" picture | `_includes/diagram-ship.html` (a copy of the main site's) |
| Header and footer | `_includes/header.html`, `_includes/footer.html` |
| Colours, layout, spacing | `assets/css/main.css` |
| Theme switch, old-link forwarding | `assets/js/main.js` |
| Site title, description, files left out of the site | `_config.yml` |
| Where `/architecture/` and `/product/` forward | `view-architecture.md`, `view-product.md` |

## Deployment

GitHub Pages deploys on a push to `main` via [`.github/workflows/jekyll-gh-pages.yml`](.github/workflows/jekyll-gh-pages.yml).

Branch model:

- `aidev`: the working branch. All commits land here first.
- `main`: the deploy branch. A PR from `aidev` to `main`, opened and merged by hand, deploys.

There is **no auto-promote workflow** in this repo. Deploys are gated by that manual merge.

## Stack

- Jekyll 3.9
- Remote theme: [`pages-themes/minimal@v0.2.0`](https://github.com/pages-themes/minimal); the layouts and CSS are local, so nothing of it shows
- kramdown Markdown processor
- Plugins: `jekyll-remote-theme`, `jekyll-seo-tag`

## License

MIT.
