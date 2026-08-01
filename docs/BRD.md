# Business Requirements Document — v1
## Personal Blog for Training, Monitoring & Performance

**Product:** Hoang Tran — Training, Monitoring & Performance Notes
**Version:** v1
**Temporary domain:** `https://emrys-notes.pages.dev`
**Planned production domain:** `https://emrystran.com`
**Editorial language:** Vietnamese
**Technology Stack:** Astro, Tailwind CSS, GitHub, Cloudflare Pages
**Content format:** Markdown-first, with optional MDX for reusable components

***

## 1. Purpose

Build a clean, single-language personal blog where Hoang Tran can publish long-form writing about basketball, training, athlete monitoring, sport science, personal experiments, and data-informed decision-making.

The product must be simple to operate: write a Markdown article, commit it, push it to GitHub, and let Cloudflare Pages build and publish the site automatically. Cloudflare Pages supports deployment from GitHub pushes and provides preview deployments for branch or pull-request changes.

The site is a custom Astro implementation built specifically for this blog. The blog must prioritize:

1. Fast, low-friction publishing
2. Excellent reading experience
3. Strong technical SEO
4. Simple, article-local citations (no inline marker system required)
5. Lightweight reader engagement through comments

***

## 2. Product Principles

### Content is the product

Infrastructure, components, and visual design exist only to improve the creation, discovery, and reading of content. No feature is justified by novelty or technical interest alone.

### Keep publishing simple

The website is a publishing system, not a complex content platform.

A new article must not require:

- Editing multiple configuration files
- Updating a content dashboard
- Registering a new taxonomy item
- Creating a project entry
- Adding a record to a citation database
- Updating a week plan
- Updating a changelog
- Manually deploying the site

The expected workflow is:

```text
Write Markdown or MDX
↓
Commit
↓
Push to GitHub
↓
Cloudflare Pages builds the site
↓
Article is published
```

### Write for readers first

The site should feel like a calm, evidence-informed field notebook. It should be credible enough for coaches, sport scientists, and data-minded readers, while remaining understandable for a person returning to training or learning basketball.

The blog must avoid appearing like:

- A SaaS dashboard
- A generic developer blog
- A fitness influencer website
- A medical website
- An overly academic journal
- A productivity dashboard

### Use complexity only when needed

The MVP must contain only the features that directly improve one of the following:

- Writing and publishing
- Reading long-form content
- Discovering articles
- Finding content through search engines
- Reading references
- Discussing an article's ideas with readers

### Prefer web standards over custom abstractions

Prefer Markdown over MDX where possible, HTML over custom components, CSS over JavaScript, and native browser capabilities over client-side libraries. Reach for a custom abstraction only when the platform genuinely cannot express the requirement.

***

## 3. Target Audience

| Audience | Primary need |
|---|---|
| People returning to training | Clear, practical, non-extreme guidance |
| Basketball learners | Training, strength, skill, fatigue, and recovery context |
| Data-minded athletes | Understanding HRV, CMJ, RPE, training load, and baselines |
| Coaches and sport scientists | Transparent reasoning and evidence-informed writing |
| Hiring managers and collaborators | Proof of communication, analytical thinking, and product sense |

***

## 4. Scope

Scope describes product capabilities. Implementation choices for these capabilities are defined in the Technology Stack and later technical sections.

### Included in the MVP

- Long-form article publishing in Vietnamese
- Reusable content components for callouts, figures, and a simple end-of-article bibliography where Markdown alone is insufficient
- Custom editorial visual design
- Light mode and dark mode reading
- Site header and footer navigation
- Table of contents for long articles
- Reading-time indicator
- Site-wide search
- Related posts, displayed in the article sidebar alongside the table of contents
- Reader comments
- RSS feed
- Sitemap
- Discoverability via robots rules, canonical URLs, and structured metadata
- Social sharing metadata (Open Graph, X/Twitter Cards)
- GitHub-to-Cloudflare Pages deployment with preview deployments

### Excluded from the MVP

- CMS
- User accounts
- Custom comment backend or database
- Custom authentication
- Newsletter
- Public dashboard
- Interactive monitoring charts
- Private editorial dashboard
- Citation database
- DOI database
- Citation validation pipeline
- Inline citation marker component (`Citation`)
- Evidence-level metadata
- Version badges
- Weekly content pages
- Series progress tracking
- Changelog page
- Content-status page
- Project registry
- Custom analytics dashboard
- Public data downloads
- Bilingual publishing or translation workflow
- Glossary
- Homepage tag cloud / "popular topics" widget

***

## 5. Publishing Workflow

### Required workflow

The publishing workflow must remain:

```text
Create or edit a .md or .mdx article
↓
Commit changes
↓
Push to GitHub
↓
Cloudflare Pages builds the website
↓
Production site updates automatically
```

No manual production deployment should be required after the initial infrastructure setup.

### Draft behavior

Articles marked as drafts must:

- Be available in local development
- Not appear in public production lists
- Not appear in search
- Not appear in RSS
- Not appear in sitemap
- Not be indexed by search engines
- Have comments disabled

### Preview behavior

A branch or pull request may generate a preview deployment for layout, article, or design review before merging to production. Cloudflare Pages creates unique preview URLs for pull requests and applies an `X-Robots-Tag: noindex` header to preview deployments by default.

***

## 6. Content Structure

### Folder structure

Content must be stored in a simple, single-language structure:

```text
src/
  content/
    posts/
```

Example:

```text
src/content/posts/hrv-rmssd.md
```

### Content format

Articles are Markdown-first. MDX is used only when an article needs a reusable component such as `Callout` or `Figure`. Authors should not be forced to use custom components where normal Markdown is sufficient.

### Minimal article metadata

Every article must support the following frontmatter fields:

| Field | Required | Purpose |
|---|---:|---|
| `title` | Yes | Article title |
| `description` | Yes | SEO description and article summary |
| `date` | Yes | Publication date |
| `updated` | No | Date of the most recent substantive content revision |
| `slug` | No | Stable URL segment, independent of the title or filename |
| `tags` | Yes | Article categorization and related posts |
| `draft` | Yes | Prevents public publication when true |
| `comments` | No | Disables Giscus on the article when set to false (enabled by default) |
| `cover` | No | Social preview or article cover image |

The `updated` field must only change after substantive content revisions — corrections to claims, added sections, or reworked arguments. It must not be updated for typo fixes, formatting changes, or other minor edits.

The `slug` field allows an article's URL to remain stable even if its title changes later. When omitted, the URL is derived from the filename.

No other metadata is required for the MVP.

Specifically, the MVP must not require:

```text
lang
translationKey
week
track
status
featured
version
evidenceLevel
references registry
project ID
series plan ID
content status
```

***

## 7. Comments (Giscus)

### Purpose

Comments allow readers to discuss an article without introducing a backend, a database, or custom authentication.

### Implementation

Comments are provided by Giscus, which stores discussions as GitHub Discussions attached to the repository. Readers authenticate with their own GitHub account; the blog itself never manages accounts, sessions, or credentials.

Requirements:

- Comments load via the `Giscus.astro` component embedded on the article page.
- Comments appear below the published article content, after the bibliography (if present).
- Comments use GitHub Discussions as the only storage layer — no custom backend and no database.
- Authentication is handled entirely by GitHub through the Giscus widget.
- Comments are enabled by default and can be disabled per article by setting `comments: false` in frontmatter.
- Comments are always disabled for draft articles, regardless of the `comments` field.
- The widget must respect light/dark mode to match the site theme.

### What comments must not require

- A moderation dashboard
- A custom comment API
- Email notifications infrastructure
- Spam-filtering services built by the project
- Any reader account outside of GitHub

***

## 8. Design and Reading Experience

### Visual direction

The blog is being redesigned from scratch, with a visual language inspired by Apple, Medium, and Vercel, with Linear as a secondary influence. The overall impression should be an editorial reading experience, not a product interface.

The design should emphasize:

```text
Editorial reading experience
Clean typography
Generous whitespace
Calm visual hierarchy
Minimal interface
Modern but timeless aesthetics
```

The design must avoid:

```text
Dashboard-like layouts
SaaS aesthetics
Heavy shadows
Excessive gradients
Decorative UI
Visual clutter
Over-animation
```

### Design principles

- The interface should disappear behind the content — readers should notice the writing, not the UI.
- Typography, spacing, and layout create hierarchy; decoration does not.
- Every visual element must earn its place by improving readability or clarity.
- Motion, when used at all, should be subtle and purposeful, never decorative.

### Typography

The approved typography direction is the sans-serif system already validated in the live design (confirmed by stakeholder review), replacing the earlier serif-body proposal.

| Area | Requirement |
|---|---|
| Article body | Clean, highly legible sans-serif font |
| Headings | Clean modern sans-serif (same family as body, distinguished by weight) |
| Navigation and metadata | Sans-serif |
| Code blocks | Monospace font |

Font direction:

```text
Body: Geist (sans-serif)
UI & Headings: Geist
Code: JetBrains Mono
```

### Design tokens

Implementation should be governed by a small, consistent set of tokens rather than ad hoc values:

| Token | Guideline |
|---|---|
| Maximum reading width | ~65–75 characters per line (roughly 680–760px) |
| Body font size | 18–20px base, scaling slightly larger on desktop |
| Line height | 1.6–1.75 for article body text |
| Vertical spacing | Consistent spacing scale (e.g. 4px base unit) for margins between blocks |
| Border radius | Small and restrained (e.g. 4–8px); avoid heavily rounded corners |
| Motion duration | Short and subtle (e.g. 120–200ms); no decorative or bouncy animation |
| Shadows | Minimal; prefer borders over elevation for separating surfaces |

### Layout

- Article text must have a narrow, comfortable reading width.
- Desktop article pages use a two-column layout: primary text column plus a right-hand sidebar containing the table of contents, related posts, and reference summary.
- Mobile reading must be first-class; sidebar content collapses below or above the article body on small screens.
- Long articles must have generous line-height and whitespace.
- Tables must remain usable on small screens.
- Code blocks must scroll horizontally without breaking page layout.
- Images must have captions when context is needed.
- Every meaningful image must have alt text.

### Color system

**Light mode**

- Warm off-white background
- Graphite text
- Muted terracotta accent
- Soft gray borders
- Low visual noise

**Dark mode**

- Dark graphite or dark green-gray background
- Soft off-white text
- No pure black page background
- Clear contrast for links, headings, code, tables, and callouts

### Required UI features

| Feature | Requirement |
|---|---|
| Header | Site identity, navigation, search, theme toggle |
| Footer | Site summary, primary links, RSS, social links |
| TOC | Displayed in the article sidebar for long articles |
| Reading time | Display near article metadata |
| Related posts | Displayed in the article sidebar, alongside the TOC |
| Comments | Giscus thread below article content, when enabled |
| Search | Pagefind-powered search of published articles |
| Theme toggle | Light/dark mode control |
| Mobile menu | Responsive and keyboard accessible |

***

## 9. Required Components

Only the following reusable components are required for the MVP.

| Component | Required behavior |
|---|---|
| `Callout` | Styled note, tip, warning, or important context block |
| `Figure` | Image with optional caption and source text |
| `References` | Bibliography list at the end of an article |
| `TOC` | Article table of contents, rendered in the sidebar |
| `RelatedPosts` | Related articles based primarily on shared tags, rendered in the sidebar |
| `ThemeToggle` | Light/dark mode switch |
| `Giscus` | Renders the GitHub Discussions comment thread when enabled |

An inline `Citation` marker component is not required for the MVP. Authors may reference sources in prose (e.g. "(Plews et al., 2013)") and list full references in the `References` component at the end of the article.

### Components not required in the MVP

```text
Citation (inline marker)
VersionBadge
DecisionRule
TrainingLog
EvidenceNote
DataNote
SeriesNavigator
Disclosure
Week page
Changelog page
Content-status dashboard
Project registry
Homepage tag cloud / topic widget
```

Normal Markdown should be preferred when it can solve the problem cleanly.

Examples:

- Use a Markdown table instead of a `TrainingLog` component.
- Use a `Callout` instead of separate `EvidenceNote` or `DataNote` components.
- Write a short disclaimer in Markdown at the bottom of an article instead of creating a special component.
- Use existing blog navigation rather than building complex series navigation.
- Reference a source in plain prose text instead of an inline citation marker component.

***

## 10. Citation Requirements

### Purpose

Citations must support evidence-informed writing without creating a research-management system or an inline citation marker system. The goal is not to build a scholarly database, but to allow articles to reference useful research cleanly and consistently.

### References component

The `References` component must render a bibliography at the end of the article.

Example article usage:

```text
<References />
```

### Citation behavior

- No inline citation marker component is required. Authors reference sources directly in the article prose (e.g. naming the author and year, or a short parenthetical reference).
- Reference entries are article-local; they only need to resolve within the current article.
- Cross-article citation reuse is intentionally out of scope for the MVP — each article defines its own references, even if the same source is cited elsewhere.
- Reference data may live in the same MDX file or in a lightweight article-level structure.
- A global citation registry is not required.
- DOI lookup is not required.
- Automatic bibliography formatting is not required beyond a consistent chosen style.
- Citation validation is not required.
- The author remains responsible for ensuring that a referenced source supports the claim.

### Editorial rules

- Reference research near the claim it supports.
- Do not use references as decoration.
- Do not overstate what a study shows.
- Clearly distinguish research findings from personal observations.
- Avoid presenting one metric, paper, or threshold as universal truth.
- Include a short health/training disclaimer only where relevant.

***

## 11. Search and Discovery

### Search

The site must include a search interface for published articles, implemented with Pagefind. Pagefind indexes the built static site directly, requiring no external service, backend, or database.

Search should cover:

- Title
- Description
- Tags
- Article content where feasible

Search results must show:

- Title
- Description or excerpt
- Date
- Tags or relevant context

Search must not show:

- Draft articles
- Duplicate technical entries

### Related posts

Related posts must appear in the article sidebar, alongside the table of contents, rather than below the article content.

The initial recommendation logic should be simple:

1. Prefer articles that share tags with the current article
2. Use publication date, most recent first, as a secondary sort when tag overlap is equal
3. Avoid the current article
4. Limit results to a small number, such as three

No advanced recommendation engine is required. No homepage-level topic/tag cloud widget is required for the MVP.

***

## 12. SEO Requirements

SEO is a core MVP requirement and must not be removed.

SEO requirements are split into two layers:

- **Agent-verifiable requirements** — requirements that can be checked directly from source code, build output, or static file contents, without needing a live deployment or a runtime measurement tool. These are the requirements an AI coding agent is expected to implement and self-verify before marking a task complete.
- **Post-deploy QA requirements** — requirements that can only be measured on a live, deployed site using external tools (Lighthouse, PageSpeed Insights, Google Rich Results Test, Search Console). These are out of scope for an AI coding agent to self-certify and must be verified by a human after deployment.

### 12.1 Agent-verifiable SEO requirements

These requirements must be satisfied by the code and build output. They can be checked by reading source files, inspecting the built `dist/` output, or running the local build — no live URL or external tool is required.

**Crawlability and indexation**

- `robots.txt` exists in the build output and includes a `Sitemap:` directive pointing to the sitemap URL.
- `sitemap-index.xml` (or equivalent) is generated in the build output via `@astrojs/sitemap` or equivalent, and includes only published, non-draft articles.
- `rss.xml` is generated in the build output via `@astrojs/rss` or equivalent, and includes only published, non-draft articles.
- Draft articles (`draft: true`) do not appear in the sitemap, RSS feed, or any public listing page in the build output.
- Preview deployments (Cloudflare Pages branch/PR builds) send an `X-Robots-Tag: noindex` response header. This must be verifiable in the Cloudflare Pages configuration or headers file (e.g. `_headers`), not just assumed.

**Canonical URLs**

- Every page includes exactly one `<link rel="canonical">` tag in `<head>`.
- The canonical URL is self-referencing (points to the page's own Vietnamese URL) and uses the configured production domain from `src/config/site.ts`, not a hardcoded string.
- No page contains more than one canonical tag.

**Metadata correctness**

- Every article page contains exactly one `<h1>`.
- Every page has a `<title>` tag that is non-empty and unique per article (derived from frontmatter `title`).
- Every article page has a `<meta name="description">` tag populated from frontmatter `description`, non-empty and unique per article.
- `<html lang="vi">` is present on every page.

**Open Graph and Twitter Card metadata**

- Every article page includes at minimum: `og:title`, `og:description`, `og:type`, `og:url`, and `og:image` (when a `cover` is set in frontmatter; omitted gracefully when not).
- Every article page includes `twitter:card` (e.g. `summary_large_image`), `twitter:title`, and `twitter:description`.
- These values are generated from a single shared `SEO.astro` (or equivalent) component fed by frontmatter — not duplicated by hand on each page.

**Structured data (schema.org)**

- Every article page includes a `<script type="application/ld+json">` block using the `BlogPosting` (or `Article`) schema type.
- The JSON-LD object includes at minimum: `headline`, `datePublished`, `dateModified` (when `updated` is set), `author`, `mainEntityOfPage`, and `image` (when a `cover` is set).
- The JSON-LD is valid, parseable JSON (no syntax errors) — this can be verified by parsing it in the build step or a test script.

**Images and layout stability**

- All images rendered through `astro:assets` (`<Image />` or `<Picture />`) have explicit `width` and `height` attributes in the rendered HTML.
- All meaningful images have non-empty `alt` text sourced from Markdown/MDX or frontmatter.
- No inline `<img>` tags bypass `astro:assets` optimization for content images in `src/content/posts/`.

**Script loading behavior**

- The Giscus component is loaded lazily (e.g. `loading="lazy"` or deferred via script attribute) and does not block initial render of the article body.
- Pagefind's search index/UI assets are only loaded when the search interface is invoked, not on every page load.
- No analytics or dashboard script is present on article pages (per Non-Functional Requirements, mục 16).

**Redirects**

- Redirect rules for `emrys-notes.pages.dev/* → emrystran.com/*` and `www.emrystran.com/* → emrystran.com/*` exist in the deployment configuration (e.g. Cloudflare Pages redirect rules or `_redirects` file) and preserve path and query string.

### 12.2 Post-deploy QA requirements (human-verified, not agent-scope)

These requirements require a live, deployed URL and external measurement tools. An AI coding agent must not mark these as "done" based on code inspection alone. They should be tracked as a separate post-launch QA checklist, run by a human after each significant deployment.

| Check | Tool | Target |
|---|---|---|
| Largest Contentful Paint (LCP) | PageSpeed Insights / Lighthouse | Under 2.5s on mobile |
| Interaction to Next Paint (INP) | PageSpeed Insights / Lighthouse | Under 200ms |
| Cumulative Layout Shift (CLS) | PageSpeed Insights / Lighthouse | Under 0.1 |
| Rich Results validity | Google Rich Results Test | `BlogPosting` schema recognized without errors |
| Open Graph rendering | Facebook Sharing Debugger | Correct title, description, image preview |
| Twitter Card rendering | Twitter Card Validator | Correct card preview |
| Indexation status | Google Search Console | Published articles indexed; drafts and previews excluded |
| Mobile usability | Google Search Console / Lighthouse | No mobile usability errors |

Post-deploy QA should be run once after the initial production launch, and again after any significant change to layout, image handling, or third-party script loading.

### 12.3 Article SEO (frontmatter-driven, agent-verifiable)

Each published article must have, generated from frontmatter without manual per-page duplication:

- One `<h1>`, matching the article `title`
- Unique `title` and `description`
- Publication `date`
- `updated` date rendered only when present and substantively revised
- Canonical URL pointing to the Vietnamese article itself
- Open Graph title, description, and image (when `cover` is set)
- X (Twitter) Card metadata
- `BlogPosting` structured data
- Semantic heading hierarchy (no skipped heading levels in article body)

### 12.4 Technical SEO (agent-verifiable)

- Public URLs must be stable and derived from `slug` when present, otherwise from filename.
- Article URLs must not change after publication unless a permanent redirect rule is added to the deployment configuration.
- Draft content must not enter sitemap, RSS, search index, or any public listing — verifiable by checking build output against `draft: true` entries.
- Preview deployments must send `noindex` headers — verifiable in deployment configuration.
- All canonical URLs, OG URLs, and sitemap entries must resolve against the single production domain defined in `src/config/site.ts`, with no hardcoded domain strings elsewhere in the codebase.

***

## 13. Domain Requirements

### Temporary phase

Before buying the custom domain, the site will use:

```text
https://emrys-notes.pages.dev
```

Cloudflare Pages provides a `*.pages.dev` subdomain after deployment.

### Production phase

When available, the site will use:

```text
https://emrystran.com
```

### Redirect requirements

After custom-domain launch:

```text
emrys-notes.pages.dev/* → emrystran.com/*
www.emrystran.com/* → emrystran.com/*
```

Redirects must preserve:

- Path
- Query string
- HTTPS

The website must use one canonical production domain only:

```text
https://emrystran.com
```

***

## 14. Deployment Requirements

### Source of truth

GitHub repository is the single source of truth for:

- Articles
- Site configuration
- Components
- Styles
- Images
- Deployment history

### Deployment model

| Event | Expected result |
|---|---|
| Push to `main` | Production deployment |
| Push to feature branch | Preview deployment if enabled |
| Open pull request | Preview URL available |
| Build fails | No production release |
| Merge to `main` | Latest production site deployed |

Cloudflare Pages can connect to GitHub and automatically deploy changes pushed to configured branches, with branch and pull-request preview URLs available for review.

### Repository structure

The repository must remain minimal:

```text
src/
  config/
    site.ts
  content/
    posts/
  components/
    Callout.astro
    References.astro
    Figure.astro
    Giscus.astro
  layouts/
  pages/
  styles/

public/

docs/

astro.config.*
package.json
README.md
```

`src/config/site.ts` holds the single central site configuration — title, description, domain, social links, and navigation — so nothing is duplicated across components or pages.

The repository does not need:

```text
taxonomy.ts
series-plan.ts
projects.ts
content-status.ts
build-content-status scripts
citation registry
reference validation scripts
editorial dashboard
```

***

## 15. Documentation Requirements

The project must include only the documentation needed to operate it confidently.

### README

The README must explain:

- What the site is
- How content is organized
- Required article frontmatter
- How drafts work
- How comments work and how to enable or disable them per article
- How production deployment works
- How preview deployment works
- Where to change site title, description, navigation, and social links via `src/config/site.ts`
- How to change the site URL after buying `emrystran.com`

### Publishing guide

A concise publishing guide must explain:

```text
Create article
Add frontmatter
Write content
Add a References list if needed
Commit
Push
Review published page
```

### Style guide

A concise style guide must define:

- Tone of voice
- Vietnamese terminology
- Title conventions
- Description conventions
- Reference/citation conventions (prose-style, no inline marker)
- How to label personal observations
- How to write uncertainty clearly

No large architecture-decision record system is required for the MVP.

***

## 16. Non-Functional Requirements

### Performance

- Static-first website
- Minimal client-side JavaScript
- Fast mobile loading
- Optimized images
- No heavy analytics scripts in the MVP
- No dashboard libraries loaded on article pages
- Giscus loads lazily and does not block initial article render
- Pagefind loads only when search is invoked

### Accessibility

- `<html lang="vi">` declared on every page
- Keyboard-accessible navigation
- Clear focus states
- Sufficient color contrast
- Semantic HTML
- Correct heading hierarchy
- Accessible search
- Accessible theme toggle
- Meaningful image alt text

### Maintainability

- No hard-coded production URLs scattered across content or components
- One central site configuration file (`src/config/site.ts`) for title, domain, social links, and navigation
- Reusable components must use shared design tokens
- No duplicated navigation definitions
- No required manual configuration for a new article

***

## 17. MVP Acceptance Criteria

Acceptance criteria are split into two layers, consistent with the approach used in mục 12:

- **Agent-verifiable criteria** — can be confirmed by an AI coding agent through code inspection, build output, local dev server behavior, or automated tests, without needing a live production URL or external measurement tool.
- **Post-deploy QA criteria** — can only be confirmed by a human on a live, deployed site, using a browser, external tools, or real reader/GitHub interactions (e.g. actually posting a comment, actually running a Lighthouse audit).

An AI coding agent must only mark agent-verifiable criteria as "done." Post-deploy QA criteria must remain open until a human explicitly confirms them after deployment.

### 17.1 Agent-verifiable criteria

**Publishing**

- A Markdown article added under `src/content/posts/` with valid required frontmatter (`title`, `description`, `date`, `tags`, `draft`) builds successfully and produces a page in `dist/`.
- An MDX article using `Callout`, `Figure`, or `References` builds successfully without errors.
- An article with a custom `slug` produces a route at the specified path in the build output, not at the filename-derived path.
- An article with `draft: true` does not appear in: the build's public listing pages, the sitemap, the RSS feed, or Pagefind's index.
- An article with `draft: true` does not render a Giscus comment thread in the built HTML.
- A build with a broken frontmatter schema (e.g. missing required field) fails the build step rather than producing a broken page.

**Reading experience**

- Header, footer, sidebar TOC, reading-time text, search trigger, sidebar related posts, and theme toggle are all present in the rendered HTML of an article page.
- Typography classes/tokens in the codebase match the approved system (Geist for body and headings, JetBrains Mono for code) — verifiable by inspecting Tailwind config and component styles.
- Sidebar content (TOC, related posts) has a defined mobile breakpoint behavior in the CSS/component logic (e.g. collapses or reorders below a specified viewport width).
- Dark mode CSS variables/tokens exist and are applied via a theme toggle mechanism (e.g. `data-theme` attribute or class toggle) — verifiable in code, not requiring visual judgment.
- Tables and code blocks in article layouts have horizontal scroll or wrap behavior defined in CSS for small viewports.
- No homepage tag cloud, topic widget, or dashboard-style component exists in the codebase (per mục 4 and mục 9 exclusions).

**Comments**

- The `Giscus.astro` component renders by default on an article page unless `comments: false` is set in frontmatter.
- Setting `comments: false` in frontmatter removes the Giscus component from the rendered output — verifiable by diffing built HTML with and without the flag.
- Draft articles never render the Giscus component regardless of the `comments` field value.
- The Giscus script tag includes a theme parameter that changes based on the site's light/dark mode state.

**Citations**

- The `References` component renders a bibliography list at the end of an article when included.
- An article without a `References` component builds and renders correctly as plain Markdown.
- No `Citation` (inline marker) component exists in `src/components/` (per mục 9 exclusion).

**SEO** (cross-reference to mục 12.1, 12.3, 12.4 — not repeated here)

**Domain and deployment**

- The build succeeds and outputs a deployable static site from a local `astro build` run.
- Cloudflare Pages configuration (`wrangler.toml` or dashboard settings, documented in `README.md`) specifies the correct build command and output directory.
- Redirect rules for domain migration (`pages.dev → emrystran.com`, `www → non-www`) exist in `_redirects` or Cloudflare Pages redirect configuration.
- No hardcoded production domain string exists outside `src/config/site.ts` — verifiable via a codebase search for the domain string.

### 17.2 Post-deploy QA criteria (human-verified after deployment)

**Publishing**

- A push to `main` triggers a production deployment visible on the live Cloudflare Pages dashboard.
- A pull request produces a working preview URL that a human can open and review.

**Reading experience**

- Mobile layout is visually usable on a real device or emulator, not just structurally present in code.
- Dark mode is visually readable and free of contrast issues on a real screen.
- The interface visually reads as calm and editorial, matching the Apple/Medium/Vercel-inspired direction — this is a subjective visual judgment call, not a code check.

**Comments**

- A real reader can authenticate with their GitHub account and successfully post a comment on a live article.
- The comment appears correctly threaded in the corresponding GitHub Discussion.

**SEO** (cross-reference to mục 12.2)

- Core Web Vitals (LCP, INP, CLS) meet target thresholds on the live site, measured via PageSpeed Insights or Lighthouse.
- Structured data passes Google Rich Results Test without errors.
- Open Graph and Twitter Card previews render correctly via Facebook Sharing Debugger and Twitter Card Validator.
- Published articles are indexed in Google Search Console; drafts and previews are confirmed excluded.

**Domain and deployment**

- The temporary `pages.dev` domain is confirmed reachable and functioning before the custom domain is purchased.
- After custom-domain launch, redirects are confirmed working end-to-end in a real browser (path, query string, and HTTPS preserved).


***

# v2 Brief (Future Iteration, Renamed for Clarity)

Future iteration work should begin only after the MVP has been used to publish consistently and there is evidence that a missing feature creates real friction.

Future work must not be started simply because a feature is interesting. It should be justified by one of two signals:

```text
The feature materially improves the reader experience.
```

```text
The feature materially reduces the effort required to publish consistently.
```

### Reader experience

- A glossary for recurring technical terms, if repeated reader confusion or repeated cross-linking need becomes evident
- Interactive charts or carefully anonymized N-of-1 data visualizations
- Optional series navigation if enough articles form clear learning paths
- A newsletter if there is consistent readership
- Revisit an inline citation marker system only if articles routinely need many precise, claim-level citations and prose-style references become hard to follow

### Authoring

- Cross-article citation reuse if the same sources are cited often enough that repetition becomes real friction
- A lightweight content template generator if repetitive article setup becomes annoying

### Infrastructure

- A small project portfolio section for the Basketball Personal Monitoring System
- More advanced search only if the archive becomes large
- A private editorial dashboard only if Git and Markdown stop being sufficient
- A homepage tag cloud / popular topics widget, only if reader navigation data shows readers need topic-based browsing beyond search and related posts
