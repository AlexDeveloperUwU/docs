# Documentation style

Rules that keep the docs consistent across projects. Projects differ, so use judgement, but deviate on purpose and not by accident.

## Languages and routes

- Every page ships in **English (root), Spanish (`es/`) and Galician (`gl/`)** with the same file path in each locale.
- **File names and routes are always English** in every locale (`installation`, not `instalacion`). Only the content is translated.
- If a page is renamed, add a redirect from the old route for all three locales in `astro.config.mjs`.
- Write the English page first, then translate. Keep natural phrasing in es/gl, not word-for-word.
- Product UI labels, code, commands, file names and field names stay in the language the product uses. If the app is English, keep its buttons in English in es/gl and say so once on the project's first page.
- Internal links are root-relative with a trailing slash and the locale prefix for es/gl: `/clipperino/guide/editor/`, `/es/clipperino/guide/editor/`.

## Project layout

```
src/content/docs/<project>/
  index.md              landing page
  installation.md       only if the project is installed (also update.md)
  guide/                end-user pages, one task per page
  technical/            how it works, for developers
```

Small projects (like Logging) may keep a flat layout (`index`, `installation`, `configuration`, `usage`). Add `guide/` and `technical/` once a project has more than about five pages.

## Front matter

Every page has `title` (short, noun phrase) and `description` (one sentence, ends with a full stop, used for search and link previews). Nothing else unless Starlight needs it.

## Standard sections

Use these names, in this order, when they apply.

**Landing page:** What is `<X>`? / The problem it solves (optional) / Key features / Quick start / Where to go next / Requirements or Browser support / Author.

**Installation page:** 1. Prerequisites / 2. Installing `<X>` (numbered `###` steps). Update pages mirror it: 1. Prerequisites / 2. Updating `<X>`. Libraries installed with a package manager (like Logging) use Requirements / Install / Quick start instead.

**Closing sections:** landing pages end with Where to go next (an "I want to... / Read" table; es/gl: Siguientes pasos / Seguintes pasos) and then Author. Other pages may end with Next steps.

**Guide page:** a one-paragraph intro, then task headings in the order a user meets them. End with Troubleshooting links or a Next steps pointer when useful.

**Technical page:** what it covers, then the model, formats or flow, then edge cases. Prefer tables for formats and key lists.

Heading rules: one `#` is never written (the title is the `#`); sentence case; no trailing colons; no heading deeper than `###`.

## Tone and wording

- Second person, present tense, active voice. Short sentences.
- Say what the user does, then what happens. Lead with the result.
- Document only what exists in the project. Never document planned or missing features, and never write "not supported" lists for things that were never promised.
- Bold UI labels and buttons (**Add Clip**), code-format everything typed or stored (`.csv`, `inicio`, `Shift`).
- No emojis, no marketing language, no "simply" or "just".

## Asides

Use Starlight asides, always with a title in brackets:

- `:::note[Title]` neutral extra information, also used for project links.
- `:::tip[Title]` optional shortcut or good practice.
- `:::caution[Title]` something that can lose data, break a setup or surprise the user.

Do not stack asides back to back.

## Code and commands

- Fence every block with a language (`bash`, `powershell`, `json`, `js`).
- One command per block when the user should run them one after another.
- Never include real tokens, keys, internal hostnames or personal paths. Use `<placeholders>`.

## Tables

Use tables for options, environment variables, formats and "I want to... / Read" navigation. Columns are short; long explanations go in prose below the table.

## Screenshots

- Stored in `public/<project>/`, referenced as `/<project>/<name>.png`, shared by all locales.
- Lowercase kebab-case names that describe the content (`editor-selection.png`).
- Desktop width around 1280 px, light theme, no personal data. Use the project's demo or sample data.
- Alt text describes what is shown and is translated.

## Versioning and changelog

- The docs site follows SemVer: a new project or section is MINOR, wording or structure fixes are PATCH, a URL change that breaks existing links is MAJOR (or add redirects and call it MINOR).
- `CHANGELOG.md` uses Keep a Changelog, written with the real version header and date. Never an `[Unreleased]` section.
- The version bump and changelog entry land in the same commit as the change.

## Before you publish

Run through [`checklist.md`](checklist.md) and make sure `npm run build` passes. The build also validates every internal link and anchor (`starlight-links-validator`), so a broken link fails it.

## Site plugins

Configured in `astro.config.mjs`: `starlight-links-validator` (build-time link check), `starlight-image-zoom` (click to zoom screenshots, no markup needed), `starlight-llms-txt` (generates `/llms.txt` and `/llms-full.txt`) and `starlight-scroll-to-top`.
