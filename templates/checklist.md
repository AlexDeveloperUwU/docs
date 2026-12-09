# New project documentation checklist

Copy this into your notes and tick items off. Replace `<project>` with the project's route name (English, lowercase, kebab-case).

## Content

- [ ] Read [`STYLE.md`](STYLE.md).
- [ ] Verify every claim against the project's source. Document only what exists.
- [ ] `src/content/docs/<project>/index.md` from [`project-index.md`](project-index.md).
- [ ] Installation and update pages from [`install-page.md`](install-page.md), if the project is installed.
- [ ] Guide pages from [`guide-page.md`](guide-page.md).
- [ ] Technical pages from [`technical-page.md`](technical-page.md).
- [ ] Screenshots in `public/<project>/` (see the screenshot rules in `STYLE.md`).
- [ ] The same files under `es/` and `gl/`, translated, with the same paths.

## Site wiring

- [ ] Sidebar group in `astro.config.mjs`, with `translations` for `es` and `gl` on every label.
- [ ] Entry in `src/content/docs/projects.md` and its `es/` and `gl/` copies.
- [ ] Link from the home page (`index.mdx`) if the project is featured there.
- [ ] Redirects in `astro.config.mjs` for any renamed route, in all three locales.

## Checks

- [ ] `npm run build` passes and the page count matches what you expect.
- [ ] `npm run dev`: open each page in en, es and gl; check sidebar labels, images and the language switcher.
- [ ] No leftover `<placeholders>`, and no Spanish or Galician file names.
- [ ] No tokens, keys, internal hostnames or personal paths anywhere in the content.

## Release

- [ ] Bump `version` in `package.json` and `package-lock.json`.
- [ ] Add the `CHANGELOG.md` entry with the real version and date (see [`changelog.md`](changelog.md)).
- [ ] Commit with Conventional Commits, for example `docs(<project>): Add <Project name> documentation`.
