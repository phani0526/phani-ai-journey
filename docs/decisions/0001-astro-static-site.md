# 0001. Astro as the static site framework

Date: 2026-11-28 · Status: accepted

**Decision.** Build the site with Astro (v7), static output, deployed to GitHub Pages via GitHub Actions.

**Why.** Content collections with schemas turn editorial rules and cross-references into build-time
checks, and islands allow interactive timelines and playgrounds without shipping JavaScript on every
page. Eleventy was the runner-up; Jekyll and plain HTML were rejected. Full comparison in
ARCHITECTURE.md section 9.
