# Sareh's World

A single static page, served by GitHub Pages at https://sarehs.world

## Changes

### Profile and content

The homepage now introduces Sareh as a London-based artist, cultural arts
events creator and senior software engineer. It describes belonging as a
recurring theme in her art and presents her volunteering and career experience
under headings and subheadings, rather than bullet points. This gives the page
a more cohesive, gallery-style biography and makes the content easier to scan.
It also notes Sareh's upcoming performance with the Zagros Daf Ensemble choir.

### Accessibility and readability

The page uses a calmer, solid parchment background to reduce visual noise and
provide consistent text contrast. A skip link, visible keyboard focus styles,
semantic headings and larger footer links support keyboard and low-vision
access. Clear section headings and shorter paragraphs also help readers
navigate the content.

### Font loading

The page uses locally hosted Cormorant and Fraunces files from `fonts/`, with
the two immediately used fonts preloaded. Its CSS is inline to avoid a
separate stylesheet request. Font preconnect hints are unnecessary because the
font files are served from the same origin as the page.

### Build and deployment

The GitHub Actions workflow builds a separate, minified HTML page and deploys
it to GitHub Pages, keeping the source readable. After publishing the workflow,
set the repository's Pages build and deployment source to GitHub Actions and
run the workflow. To build locally, run `npm ci` followed by `npm run build`;
the resulting site is in `_site/`.

### Zagros Daf Ensemble

The unlinked `/zagros-daf-ensemble/` page lists the seven songs and links to a
password-protected Proton Drive folder. The page and folder link are public;
the scores are not included in the site build. Local score copies under
`zagros-daf-ensemble/scores/` are ignored by Git. The page asks search engines
not to index it and `robots.txt` asks crawlers not to visit it, but these
requests do not prevent access by non-compliant crawlers or other visitors.
The deployment workflow checks that the folder link leads to Proton's password
prompt. To run that check locally, build the site, install Chromium with
`npx playwright install chromium`, then run `npm run test:e2e`. The test needs
internet access but does not use or verify the folder password.

### Domain configuration

The intended canonical address is `https://sarehs.world`, without `www`.
Configure four apex A records (`@`) pointing to `185.199.108.153`,
`185.199.109.153`, `185.199.110.153` and `185.199.111.153`. Configure `www` as
a CNAME pointing to `sareh.github.io`; GitHub Pages will redirect it to the
apex domain. Keep the existing nameserver and email TXT records unchanged.
