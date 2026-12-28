# ARCHITECTURE — sid-inthub.github.io (the build page)

System design for the GitHub page: a static Jekyll site on GitHub Pages, with no backend, no bundler and no AWS.

Since 2026-12-25 the page has one job: to show people who read code how Sid's three SaaS products are built. The profile itself (who he is, roles, skills, certifications, experience, project stories) is the main site, `sid-inthub-profile` (Next.js → `sid.inthub.com.au`), a separate codebase that is **not** described here.

---

## System overview

```mermaid
flowchart LR
  Author[Sid / Author] -->|edit| Repo[sid-inthub.github.io repo]
  Repo -->|push to aidev| AIDev[aidev branch]
  AIDev -->|manual PR + merge| Main[main branch]
  Main -->|push trigger| GHA[GitHub Actions:<br/>jekyll-gh-pages.yml]
  GHA --> Build[actions/jekyll-build-pages]
  Build --> Artifact[Pages artifact: _site/]
  Artifact --> Deploy[actions/deploy-pages]
  Deploy --> Pages[GitHub Pages CDN]
  Pages -->|HTTPS| Visitor[Visitor browser]
```

- **No AWS, no S3, no CloudFront.** Hosting is GitHub Pages end to end.
- **No build step in the repo**: `actions/jekyll-build-pages@v1` builds in CI; locally `bundle exec jekyll build` does the same.
- **No tests, no lint.** The GitHub Pages build is the only gate.

---

## Site composition

```mermaid
flowchart TB
  Index[index.html<br/>layout: default]:::shell --> Layout[_layouts/default.html]
  Data[_data/page.yml<br/>every sentence and number]:::data --> Index
  Layout --> Head[_includes/head.html<br/>fonts, CSS, theme script, SEO]
  Layout --> Header[_includes/header.html<br/>jumps, main site, theme switch]
  Layout --> Footer[_includes/footer.html]
  Layout --> JS[assets/js/main.js]
  Head --> Css[assets/css/main.css]
  Index --> Ship[_includes/diagram-ship.html<br/>copied from the main site]
  ViewA[view-architecture.md<br/>/architecture/] --> Fwd[_layouts/forward.html]
  ViewP[view-product.md<br/>/product/] --> Fwd
  Fwd -->|forwards to the same view| MainSite[sid.inthub.com.au]

  classDef shell fill:#eef,stroke:#88a;
  classDef data fill:#efe,stroke:#8a8;
```

### One page

[`index.html`](index.html) holds six sections, in this order:

1. The first screen: what the page is, and the way to the main site.
2. **From spec to production**: the "how a change ships" picture and the commit counts.
3. **What every agent session reads first**: rules and skills, sources of truth, memory, contracts.
4. **The products, as built**: CliqMenu, CliqHours and CliqBooks, then Kidrota, which is on trial and not counted in the three. Two by two on a desktop.
5. **The calls behind them**: one architecture call per product story, each linking to its story on the main site.
6. **Write-ups**: the two posts on inthub.com.au.

The file is `.html`, not `.md`, so kramdown never touches the inline SVG.

### One data file

Every sentence, number, link and status is in [`_data/page.yml`](_data/page.yml), with a comment naming its source. The templates only place it. The numbers come from the main site's private facts file (sid-inthub-profile `docs-local/profile-refresh/facts.md`), so both sites say the same thing and a fact check is one file against another.

### The picture

[`_includes/diagram-ship.html`](_includes/diagram-ship.html) is a copy of the main site's inline SVG (its `components/DiagramShip.tsx`), in two forms: a wide one from 900px and a tall one below. It is drawn on the page's colour tokens, so it follows the theme. The `.dg` rules in `main.css` are the main site's, copied.

### Styling

[`assets/css/main.css`](assets/css/main.css) is the only stylesheet a page loads. Its tokens have the main site's names and values. Light is the base; dark applies when the system is dark, unless the visitor picked light. `assets/css/styles.css` is legacy and linked by no page. The `pages-themes/minimal` remote theme is still configured, but nothing of it shows.

### Behaviour

[`assets/js/main.js`](assets/js/main.js), no framework, two concerns. The page reads the same without it.

1. **Theme switch.** A stored pick (`localStorage.theme`) is applied to `<html>` before first paint by an inline script in the head; the button flips and stores it. With no pick, CSS follows the system.
2. **Old links.** Until 2026-12-25 the page had Skills, Certifications and Experience tabs and the project stories. A link such as `/#experience` is sent to that section of the main site.

```mermaid
flowchart LR
  Old1["/architecture/, /product/"] -->|forward page| V[the same view on sid.inthub.com.au]
  Old2["/#skills, /#certifications, /#experience"] -->|main.js| P["/profile/ on the main site"]
  Old3["/#projects, an old story anchor"] -->|main.js| W["/work/ and its story pages"]
```

The two view addresses forward without a plugin: a refresh tag, a script that carries the `#anchor` across, and a plain link for a browser that runs neither.

---

## Deploy pipeline (detail)

```mermaid
sequenceDiagram
  participant S as Sid (local)
  participant GH as GitHub
  participant Pages as GitHub Pages
  participant V as Visitor

  S->>GH: git push aidev
  S->>GH: open PR aidev → main (manual)
  S->>GH: merge PR
  GH->>GH: trigger jekyll-gh-pages.yml on main
  GH->>GH: actions/checkout@v4
  GH->>GH: actions/configure-pages@v5
  GH->>GH: actions/jekyll-build-pages@v1<br/>(source ./, dest ./_site)
  GH->>GH: actions/upload-pages-artifact@v3
  GH->>Pages: actions/deploy-pages@v4
  Pages-->>V: HTTPS sid-inthub.github.io
```

**Notes:**

- The workflow uses GitHub's hosted runners and the GitHub-Pages-resolved gem versions, **not** the local `Gemfile.lock`.
- Deploy time is about 1 to 2 minutes after the merge to `main`.
- `README.md` and `ARCHITECTURE.md` are left out of the site by `exclude` in `_config.yml` (until 2026-12-25 GitHub Pages served both).
- This page links to pages of the main site. When both change together, the main site goes live first.

---

## Cross-repo position

```mermaid
flowchart TB
  subgraph Build[The build page: this repo]
    P1[sid-inthub.github.io<br/>Jekyll + GitHub Pages]
  end
  subgraph Profile[The profile: active]
    P2[sid-inthub-profile<br/>Next.js + S3 + CloudFront<br/>sid.inthub.com.au]
  end
  subgraph Infra[Supporting INTHUB repos]
    Infra1[inthub-infra<br/>Terraform IaC]
    Infra2[inthub-serverless<br/>Python Lambda]
    Infra3[website-inthub<br/>Corporate site]
  end

  P1 -->|sends visitors to| P2
  P2 -.->|facts, tokens, the picture| P1
  P2 --> Infra1
  Infra3 --> Infra1
  Infra3 --> Infra2
```

- This repo stays in **maintenance mode**: content refreshes only, no redesign without an explicit ask.
- The main site is the place for new profile work, and the source of this page's numbers, colours and picture.
- The INTHUB supporting repos do not interact with this site.

---

## Decisions worth knowing

- **One job (2026-12-25).** The page shows how the products are built and sends everyone else to the main site. Skills, certifications, experience and the role cards were cut, because the main site's `/profile/` already holds them. Three items the main site lacked were moved there; the older tools were let go.
- **Copy in a data file.** One file to check against the facts, and templates that cannot drift.
- **Forwarding without a plugin.** Two tiny pages do what `jekyll-redirect-from` would, with no new dependency.
- **Stay on `pages-themes/minimal`.** Removing it is a change nobody asked for.
- **No build step beyond Jekyll.** No Tailwind, esbuild or JS bundler.
- **Manual PR-based deploy.** No `auto-promote-pr.yml`: the manual gate means a stray `aidev` commit cannot go live.
- **Decided 2026-09-26: keep the site** (not redirect, not delete). Closed.
