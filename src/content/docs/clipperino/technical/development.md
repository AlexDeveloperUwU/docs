---
title: Development
description: Run, build, lint and deploy Clipperino, and the conventions to follow when contributing.
---

Clipperino is open source under the AGPL v3. The code lives at [github.com/AlexDeveloperUwU/clipperino](https://github.com/AlexDeveloperUwU/clipperino). Version 1 (vanilla JavaScript) is kept on the `v1` branch.

## Commands

```bash
npm install
npm run dev       # dev server with Vue DevTools (dev only)
npm run build     # production build to dist/
npm run preview   # serve the production build
npm run lint      # ESLint
npm run format    # Prettier
```

There is no test project. Run the app and exercise the change.

:::note[Dev versus production]
The Content-Security-Policy `<meta>` tag is injected **only in production builds**, because the dev tooling needs blob workers and inline scripts. Check network-related changes with `npm run build` and `npm run preview`.
:::

## Deployment

Build once and publish `dist/` to any static host. On Cloudflare Pages use the build command `npm run build` and the output directory `dist`. The app uses a relative `base` (`./`).

## Versioning

The version lives in `package.json` only. Vite injects it as `__APP_VERSION__`, which the footer and project files read.

```bash
npm version <patch|minor|major> --no-git-tag-version
```

Then add the entry to `CHANGELOG.md` ([Keep a Changelog](https://keepachangelog.com/) format, no `[Unreleased]` section). The service worker's precache revision updates on build, so there is no manual cache bump.

## PWA

`vite-plugin-pwa` is configured with `registerType: "prompt"`. A new service worker waits (`ui.updateReady = true`) until the footer's **Update available** button calls `applyUpdate`. `onOfflineReady` shows the *Ready to work offline* toast. The manifest defines a standalone app with SVG icons (regular and maskable). The Workbox glob precaches `js`, `css`, `html`, `ico`, `png`, `svg`, `webmanifest` and `mp4`.

## Content-Security-Policy

Production builds prepend this policy:

```text
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; media-src 'self' blob:;
connect-src 'self' https://generativelanguage.googleapis.com;
font-src 'self' data:; worker-src 'self'; manifest-src 'self';
base-uri 'self'; form-action 'self'
```

`media-src blob:` lets the player use the object URL of your local video. Add an origin to `connect-src` only for a deliberate new integration.

## Code conventions

- **English only**: identifiers, strings, docs. The exception is the data field names `inicio`, `fin` and `transcripcion`, kept for file compatibility.
- **JSDoc** (one line, what and why) on exported functions and store actions. No inline `//` comments and no banner comments.
- **Shared Tailwind class combinations** go in `@layer components` in `style.css`.
- **Layering**: `components` → `composables` / `stores` / `services` → `lib`. `lib/` stays pure (no Vue, no browser APIs, no clock).
- **Store arrays are replaced, never mutated.**
- **Both tabs stay mounted** (the inactive one is `inert` and faded) so the video and scroll position survive.
- Local storage keys keep the `clipperino_*` prefix. Note that `startPersistence()` must run only after the startup prompt is resolved.

## Adding an export format

1. Add a pure builder to `src/lib/exporters.js` (input: clips; output: a string).
2. Register it in the `FORMATS` map in `src/services/exportClips.js` with a file name, MIME type and label.
3. Add a button next to **JSON** and **EDL** in `components/editor/ClipList.vue`.
4. Document it in the [Export guide](/clipperino/guide/export/) and in [Data formats](/clipperino/technical/data-formats/).

## Project files and the Colab notebook

- `.clpproj` handling is described in [Data formats](/clipperino/technical/data-formats/#project-files-clpproj). Keep it compatible with version 1 files.
- `utils/Clipperino_Transcript.ipynb` is the Google Colab notebook that generates transcripts with Whisper large-v3.

## Credits

Icons by [Lucide](https://lucide.dev/), Markdown rendering by [marked](https://marked.js.org/), and the EDL logic adapted from [Marker Converter by Enbyss](https://www.enbyss.com/tools/marker-converter).
