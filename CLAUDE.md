# CLAUDE.md

Documentation site for AlexDevUwU projects. Astro + Starlight, English at the root plus `es/` and `gl/`. Content lives in `src/content/docs/`; the sidebar and redirects live in `astro.config.mjs`.

## Writing documentation

Before adding or editing any documentation page, read [`templates/STYLE.md`](templates/STYLE.md) and start from the matching file in [`templates/`](templates/README.md). For a new project, follow [`templates/checklist.md`](templates/checklist.md).

- Routes and file names are always English, in every locale.
- Every page ships in en, es and gl.
- Document only what exists in the project; verify against its source.
- `templates/` is internal scaffolding and is never published (Starlight only builds `src/content/docs`).

## Commands

```bash
npm run dev      # dev server
npm run build    # production build (must pass before a release)
```

There is no lint or test script.
