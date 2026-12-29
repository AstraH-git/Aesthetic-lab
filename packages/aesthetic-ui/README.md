# Aesthetic UI

**A quiet, precise UI foundation for the web.**

Aesthetic UI is a small, framework-free CSS design system for building clean interfaces without adding a frontend framework or runtime dependency. It ships design tokens, practical components, layout utilities, and a tiny optional JavaScript helper.

> Minimal by default. Flexible by design.

## Package

- **Name:** `@astrah-git/aesthetic-ui`
- **Version:** `1.0.0`
- **Registry:** GitHub Packages (npm)
- **License:** MIT
- **Dependencies:** None
- **Framework:** None required

## Install

Authenticate to GitHub Packages first (see [Publishing and installation](#publishing-and-installation)), then:

```bash
npm install @astrah-git/aesthetic-ui
```

## Use the CSS

```css
/* In your application stylesheet */
@import "@astrah-git/aesthetic-ui";
```

Or import individual layers:

```css
@import "@astrah-git/aesthetic-ui/tokens";
@import "@astrah-git/aesthetic-ui/components";
@import "@astrah-git/aesthetic-ui/utilities";
```

## Optional JavaScript

```js
import { setTheme, toggleTheme, showToast } from "@astrah-git/aesthetic-ui/js";

setTheme("dark");
toggleTheme(); // switches light/dark
showToast("Changes saved", { tone: "success" });
```

The JavaScript helper is optional. All CSS components work without it.

## Quick example

```html
<main class="au-shell au-stack">
  <span class="au-badge au-badge--accent">Aesthetic UI</span>
  <section class="au-card au-stack">
    <h1 class="au-heading">Make room for good ideas.</h1>
    <p class="au-muted">A clean starting point for your next interface.</p>
    <div class="au-cluster">
      <button class="au-button au-button--primary">Get started</button>
      <button class="au-button au-button--secondary">Read the docs</button>
    </div>
  </section>
</main>
```

## Included

| Layer | What's inside |
|---|---|
| Tokens | Colour, typography, radius, spacing, shadows and motion |
| Components | Buttons, cards, badges, alerts, fields, progress and dividers |
| Utilities | Containers, stacks, clusters, grids, muted text and visually-hidden |
| JavaScript | Theme helpers and accessible toast notifications |

## Theming

Aesthetic UI defaults to a light neutral theme. Add `data-theme="dark"` to the document root to switch to dark mode:

```html
<html lang="en" data-theme="dark">
```

Override tokens in your own CSS:

```css
:root {
  --au-accent: #6d5ce8;
  --au-radius-card: 1.25rem;
}
```

## Accessibility

- Components inherit semantic HTML; use the correct element for the job.
- Focus-visible styles are included.
- Reduced-motion preferences are respected.
- Toast notifications use an ARIA live region.
- Colour contrast should be checked again when overriding tokens.

## Development

This package is intentionally build-free.

```bash
cd packages/aesthetic-ui
npm pack --dry-run
```

The package is plain CSS and JavaScript, so there is no compilation step.

## Publishing and installation

Aesthetic UI is configured for the GitHub Packages npm registry, not the public npm registry.

Create a GitHub personal access token with the required package permissions (`read:packages` for installation; `write:packages` for publishing). Keep the token private.

Create a user-level or project-level `.npmrc`:

```ini
@astrah-git:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
always-auth=true
```

Set `GITHUB_TOKEN` in your shell or secret manager. Do not commit a real token or `.npmrc` containing a literal token.

Publish from this directory:

```bash
npm publish
```

For GitHub Actions, use the repository's `GITHUB_TOKEN` with `packages: write` permissions and configure the npm registry to `https://npm.pkg.github.com`.

## Versioning

This package follows semantic versioning:

- Patch: fixes that do not change the public API.
- Minor: backwards-compatible components or tokens.
- Major: breaking API or design-token changes.

## Part of Aesthetic-lab

Aesthetic UI is the first reusable package from **Aesthetic-lab**.

**Build boldly. Experiment deliberately. Refine relentlessly.**
