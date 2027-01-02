---
paths:
  - "_data/page.yml"
  - "index.html"
  - "_config.yml"
  - "view-architecture.md"
  - "view-product.md"
---

# The page's words and numbers (Sid, 2026-12-25; Profile roadmap PF32)

- **Every sentence and number on the page is in `_data/page.yml`**, each with a comment saying where it is from. The templates hold no copy.
- **Numbers and statuses come from sid-inthub-profile `docs-local/profile-refresh/facts.md`** (private: Sid's answers and the counts of 25 Dec 2026). Never count anything yourself for this page, and change a number here only after that file changes. The main site carries the same numbers: change both together.
- **Never on this page:**
  - "solo", "one person" or "one reviewer" (the copy elsewhere says "a small team and AI agents");
  - CliqMenu as anything but "an invite-only pilot in New Zealand"; a launch date; customers, orders or revenue;
  - for CliqBooks: its technology, a date, author or order counts, anything about AI (its app for authors is on the App Store and Google Play);
  - for Kidrota (listed since 2026-12-29, on Sid's word): how many families, a date, a price, the stores or anything about AI; its status is "New: families join by invitation." and its privacy line ends "no tracking tools" (counted as the fourth product since the same day, Q-COUNT B);
  - a count of AI features; any product codename, repo name or internal file name;
  - that a fresh agent reviews every change: it reviews "changes that touch access, money, data or privacy";
  - em or en dashes (a spaced hyphen, or a full stop).
- **No email address anywhere in this repo** (Sid, 2026-12-29, PF35): it is public. "Contact me" links to the form on the main site (`contact_url`), so the form must be live there before a change to that link is merged. New commits use GitHub's no-reply address (this clone's local git config).
- **Plain English, first person.** Stack names always sit under the line that AI agents write most of the code.
- **One home for each thing.** Who Sid is, his roles, skills, certifications, experience and the project stories live on the main site (`/profile/` and `/work/`). They were cut from this page on purpose: don't bring them back.
- **Title and description** are the page's own (Q-TITLE A), in `_config.yml`. No pipe `|` in either: jekyll-seo-tag runs them through Markdown, kramdown reads `A | B` as a table, and the pipe vanishes from og:title and the meta description (fixed 2026-10-03).
- **`/architecture/` and `/product/`** only forward to the same view on the main site. The story links and the `moved` list point at main-site pages, so when both sites change together the main site goes live first.
- Sid's answers of 2026-12-25, word for word: sid-inthub-profile `docs-local/profile-refresh/part-b-notes.md`.
