# Jimlan Consulting Group

React + TypeScript website foundation with nine prerendered pages, two service divisions, responsive navigation, accessible inquiry UI, and configuration for an owner-only Sites review deployment. Deployment is not yet completed.

## Current stage

This is a **private review build**, not an approved public website. Forms validate synthetic entries locally and explicitly do not save or send messages. A public-build command is intentionally blocked until reviewed content, legal pages, disclosures, delivery infrastructure, and release verification are implemented.

This GitHub repository is public and contains application code and website assets. The source PDF, internal approval checklist, credentials, and private page manuscripts are not committed here. A future owner-private Sites source checkout will need the manuscript subset required to reproduce the private build. GitHub pushes do not automatically deploy the Site.

## Develop with real content

Requires Node 22.12+ (tested with Node 24) and npm.

```sh
npm ci
# Set JIMLAN_CONTENT_DIR to the private documentation-package directory.
npm run dev
```

The default local lookup is `../jimlan-website-documentation`. The directory must contain `pages/`, `shared/footer.md`, and `07-seo.md`. On a managed private Sites checkout, the same inputs live in `site-review-source/`. These inputs are never copied into public hosting assets. Browser render data is generated under ignored `src/content/generated/`.

Without the private manuscripts, set `JIMLAN_USE_FIXTURE=1` to develop or run CI with explicitly synthetic content. Never deploy a fixture build as the customer website.

```sh
npm test
npm run build
npm run preview
```

`build` compiles the private content, checks TypeScript, bundles React, prerenders the nine routes and a 404, and checks the output for internal documents and editorial instructions. `preview` binds to loopback at port 4173. The private-review output is noindex and has no public sitemap. `npm run build:public` fails by design at this stage.

## GitHub deployment testing

The included GitHub Actions workflow checks the code using synthetic content; it does not deploy GitHub Pages. A fresh clone requires either the private manuscript inputs or `JIMLAN_USE_FIXTURE=1` to build. The current root-relative URLs assume hosting at the domain root. Hosting under a project path such as `/jimlan-consulting/` requires a base-path update for links, assets, and prerendered routes before deployment. No GitHub Pages deployment workflow is configured yet.

## Routes

Insurance Services and Medicare are temporarily off. Set `showInsurance` to `true` in `src/content/site-features.json` and rebuild to restore both pages, their navigation and inquiry options, and the original copy. With the setting off, the build produces seven pages plus the 404 page.

`/`, `/about-us`, `/business-consulting`, `/industry-experience`, `/data-analytics`, `/insurance-services`, `/medicare`, `/why-jimlan`, `/contact`.

The division is now Insurance Services. `/financial-insurance` remains a compatibility page with the new canonical URL. Contact links use `service=insurance`; the old service value remains accepted for existing links. The private manuscripts and SEO inputs must include the November 27, 2026 insurance-only copy revisions to reproduce the current local preview.

Desktop division dropdowns and the modal mobile navigation expose all nine destinations. Query parameters on Contact prefill one of the approved architecture's service categories, with a separate consultation-request intent. Unknown or repeated parameters are ignored.

## Layout and content

- `src/app/`: shared shell and route registry.
- `src/pages/`: Home, About, Contact, and a shared editorial template for the six remaining pages.
- `src/components/`: navigation/footer, content blocks, CTA controls, and inquiry form.
- `src/content/`: types and ignored generated render data.
- `src/lib/`: service mapping, query parsing, form validation.
- `src/styles/`: navy/gold/white tokens and responsive styles.
- `public/images/`: generated editorial imagery, including the approved founder-based banner and service-division scenes; earlier concepts are retained as source assets.
- `public/fonts/`: self-hosted Manrope and its license.
- `scripts/`: content preparation, approval guard, prerender, output verification, local serving.
- `tests/`: meaningful validation and approval-boundary tests.
- `.openai/hosting.json`: the existing Sites project identity and static output directory; reuse it.

Full-page navigation uses prerendered HTML, so it does not require a client router or JavaScript to read the site. React hydrates menus and preview-form interactions. A shared service-page template avoids six duplicated components while preserving all individual routes and complete copy.

The photographic homepage uses viewport-fixed hero and waterfront backgrounds above 650px, with static phone and reduced-motion fallbacks. Reading sizes are centralized in `readability.css`; navigation chevrons use centered SVG icons. Founder imagery is disclosed as AI-generated scenes based on their supplied photographs.

## Site workflow

Use the installed Sites skill and its source/build/package helpers. Preserve the project ID and owner-only audience. Publish from the private managed source checkout, not by pushing draft manuscripts into this public repository. Keep secrets in runtime environment settings, never Git or browser code.

Before public launch: resolve the private approval register; provide approved assets and policy/disclosure text; implement and test actual inquiry delivery; then implement the explicit approved-public-content release path and update indexing/metadata. Do not merely remove the review banner or change site visibility.
