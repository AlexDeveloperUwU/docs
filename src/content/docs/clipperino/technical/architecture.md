---
title: Architecture
description: The stack, the layering rule, the module map and the conventions behind Clipperino's code.
---

Clipperino is a client-only single-page app. There is no backend: files are read in the browser, state lives in memory and local storage, and the only network call is the optional Gemini request.

## Stack

| Piece | Choice |
| --- | --- |
| UI | Vue 3 (`<script setup>`), plain JavaScript (no TypeScript) |
| State | Pinia (setup stores) |
| Build | Vite, `vite-plugin-pwa` (Workbox) |
| Styling | Tailwind CSS 3 with shared classes in `@layer components` |
| Icons | Lucide (`@lucide/vue`) |
| Changelog rendering | `marked` + `dompurify`, lazy-loaded on first open |
| Hosting | Any static host (Cloudflare Pages: build `npm run build`, output `dist`) |

## Layering

Dependencies point one way:

```text
components  →  composables / stores / services  →  lib
```

`lib/` is **pure**: no Vue, no browser APIs and no clock. Timestamps and dates are passed in by callers, which keeps every function easy to reason about and test.

## Module map

### `src/lib/` (pure helpers)

| Module | Responsibility |
| --- | --- |
| `csv` | RFC 4180 parser, delimiter sniffing, header detection, skipped-row count. |
| `timecode` | `MM:SS` / `HH:MM:SS` ↔ seconds, durations, the one-hour EDL shift. |
| `clips` | `buildClip` and the previous/next clip lookups. |
| `text` | Case-insensitive search and match-highlight segments (minimum 2 characters). |
| `timeline` | Ruler ticks, clip block geometry, snap lookup. |
| `exporters` | `clipsToJson`, `clipsToEdl`. |
| `projectFormat` | `.clpproj` envelope build/parse and file names. No I/O. |
| `aiPrompt`, `aiClips` | Gemini prompt and validation of the model's answer into clips. |
| `popover`, `tourSteps` | Tour popover placement and the tour's step data. |

### `src/stores/` (Pinia)

| Store | Owns |
| --- | --- |
| `project` | Transcript lines, clips, selection, edit mode, AI suggestions, `demoActive`. |
| `media` | Video URL and metadata, playback state, subtitles, previous/next clip, volume and mute. |
| `search` | Search term, matches and the current match. |
| `ui` | Active tab, modals (`ui.open(name, payload)`), toasts, `navigateToLine`, `ui.confirm()`, tour step, `updateReady`, `savedAt`. |

### `src/services/` (side effects)

| Service | Responsibility |
| --- | --- |
| `persistence` | Autosave to local storage and restore. |
| `importCsv`, `dropRouter` | CSV import; routing a dropped file by type. |
| `exportClips`, `download` | JSON/EDL export and file downloads. |
| `projectFile` | `.clpproj` save/open, gzip. |
| `videoPicker`, `handleStore` | File System Access picker and the remembered handle in IndexedDB. |
| `aiClient`, `aiSuggest` | Gemini request with retries; suggestion flow and settings. |
| `demo` | The demo project and tour start/exit. |
| `pwa` | Service worker registration and the update prompt. |
| `volumeStorage` | Volume and mute persistence. |

### `src/composables/`

`useRowWindow` (windowed transcript rows), `useTimelineScrub`, `useTimelineZoom`, `useAudioOutputs`, `useFilePicker`, `useFileDrop` (the single app-wide drop zone in `App.vue`) and `useTourProgress`.

### `src/components/`

`editor/`, `preview/` and `modals/` hold the feature UI, next to the header, footer, toasts, drop overlay, demo banner, tour overlay and the narrow-screen notice.

## Key design decisions

- **Immutable arrays.** Store arrays (`transcriptions`, `clips`, `selected`, `suggestions`) are `shallowRef`s that are **replaced, never mutated**. Large transcripts stay cheap to track and watchers fire predictably.
- **A line belongs to one clip.** `usedIndexSet` is derived from all clips except the one being edited, and both single and range selection skip those lines.
- **Windowed table.** `useRowWindow` renders only the rows near the viewport so thousands of lines scroll smoothly.
- **Both tabs stay mounted** and laid out on top of each other (the inactive one is `inert` and faded out), so the video and the table scroll position survive tab switches and the Preview tab is never rebuilt.
- **Modal confirmations are promises.** `ui.confirm()` resolves when the user answers, which keeps destructive flows linear. Opening any other modal declines a pending confirmation.
- **Autosave starts late.** `startPersistence()` runs only after the startup prompt is resolved. An earlier flush would overwrite the saved session with an empty one.
- **Local-first privacy.** The CSP in production builds allows network access only to `'self'` and `generativelanguage.googleapis.com`.
- **Spanish data field names** (`inicio`, `fin`, `transcripcion`) are kept on purpose so files from earlier versions keep working.

## Onboarding and the tour

First run opens the welcome dialog (flag `clipperino_welcomed`). The tour **is** the demo: `TourOverlay` follows `data-tour` attributes and advances when `useTourProgress` sees the step's `until` action, read from store state or from `ui.signal(name)` (`range`, `export`, `skip`, `clipBlock`, `scrub`, `keySeek`, `volume`, `zoom`). Each step's `before` rebuilds the state it needs, so Back and Skip work from anywhere, and a step whose `requires` was lost (a cancelled dialog) steps back.
