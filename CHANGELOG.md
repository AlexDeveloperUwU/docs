# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.4.1] - 2026-12-10

### Fixed
- Tighter vertical spacing on pages: smaller gap under the title window, before section headings and between blocks, so text no longer looks like it floats.

## [2.4.0] - 2026-12-10

### Added
- LiberTeis: Configuration and Usage pages (settings, email server, roles, bookings, library screen), in all three languages.

### Changed
- LiberTeis: the overview now lists only features that exist in the app, and links to the new pages.

### Removed
- LiberTeis: claims about list export, per-event pages, QR codes on the screen and device-restricted pages, which the app does not implement.

## [2.3.0] - 2026-12-10

### Changed
- The site is now called DocHub (title, header and llms.txt project name).
- The "On this page" panel is quieter: no divider, more spacing, muted links that brighten on hover and for the current section.
- The header search box is centered on the screen, with the GitHub link and language picker pinned to the right.
- Added more spacing between projects in the sidebar.

### Removed
- The four feature cards from the home page, in all languages.
- The custom "created by… GPL-3.0" credit line at the bottom of every page.

## [2.2.3] - 2026-12-10

### Fixed
- The page path in the title bar now wraps only at slashes, with more padding, and hides the window dots on narrow screens.

## [2.2.2] - 2026-12-10

### Fixed
- Long page paths in the title bar no longer get cut off on narrow screens; they wrap onto a second line.

## [2.2.1] - 2026-12-09

### Added
- `templates/` with a style guide, page templates (project landing, installation, guide, technical), a project README template, a changelog template and a new-project checklist. Internal only, not published on the site.
- `CLAUDE.md` pointing to the templates and the documentation rules.
- Starlight plugins: `starlight-links-validator` (fails the build on broken links), `starlight-image-zoom`, `starlight-llms-txt` and `starlight-scroll-to-top`.

### Changed
- LiberTeis and Logging landing pages and the Logging usage page now follow the shared section names (Where to go next, Next steps), in English, Spanish and Galician.

## [2.2.0] - 2026-12-09

### Added
- Clipperino documentation in English, Spanish and Galician: overview, a user guide (getting started, CSV format, editor, AI suggestions, preview, audio, export and projects, troubleshooting) and a technical reference (architecture, data formats, storage, AI internals, development), with screenshots.
- Clipperino entry in the sidebar and in the project list.

### Changed
- Page routes are now English in every language (`projects`, `installation`, `update`, `configuration`, `usage`). The old Spanish routes redirect to the new ones.
- The page title bar shows the real file path of each page.

## [2.1.0] - 2026-12-09

### Added
- Logging documentation (overview, installation, configuration, usage) in English, Spanish and Galician.
- Logging entry in the sidebar and in the project list.

## [2.0.0] - 2026-12-09

### Added
- Multilingual docs (English, Spanish, Galician) with a language picker.
- Sitemap, edit links and last-updated dates.

### Changed
- Migrated from VitePress to Starlight (Astro 7).
- English is now the default language at `/`; Spanish moved to `/es/`.
- CI updated to Node 22, current GitHub Actions and `npm ci`.
- Fixed Spanish typos and removed duplicated install requirements.

### Removed
- Dead `/youtube` link.
