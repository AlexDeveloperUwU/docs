---
title: Storage
description: Which browser storage Clipperino uses, which keys it writes, and what Clear Data removes or keeps.
---

Clipperino keeps data only in your browser. Nothing is sent to a server.

## Local storage keys

All keys start with `clipperino_` (kept from version 1 for compatibility).

| Key | Holds | Written by | Removed by Clear Data |
| --- | --- | --- | --- |
| `clipperino_transcriptions` | Transcript lines (JSON) | `persistence` | Yes |
| `clipperino_clips` | Clips (JSON) | `persistence` | Yes |
| `clipperino_suggestions` | Staged AI suggestions; removed when there are none | `persistence` | Yes |
| `clipperino_selected` | Current selection | `persistence` | Yes |
| `clipperino_video_meta` | Video name and duration (not the file) | `persistence` | Yes |
| `clipperino_last_viewed_line` | Last line you worked on | `persistence` | Yes |
| `clipperino_json_clips` | Legacy key from older versions | removed on clear | Yes |
| `clipperino_welcomed` | Flag: the welcome dialog was shown | `persistence` | **No** |
| `clipperino_volume` | `{ volume, muted }` | `volumeStorage` | **No** |
| `clipperino_ai` | `{ key, model, consented }` for AI suggestions | `aiSuggest` | **No** |

The last three live outside the session keys on purpose, so clearing your work does not reset your preferences or delete your AI key.

## IndexedDB

A database named `clipperino` (version 1) with one object store, `handles`, holds the `FileSystemFileHandle` of your video under the key `video`. It exists only in browsers with the File System Access API and lets **Re-import Video** reopen the file without a picker. Failures are ignored silently. **Clear Video** deletes the handle.

## Autosave behavior

- Writes happen **300 ms** after the last change, and again on `pagehide` and when the tab becomes hidden.
- Each write replaces all session keys together. If a write fails, the previous values are **rolled back**; on a quota error the user sees *"Storage limit reached - recent changes are not being saved..."* once.
- When there is no transcript, no clips and no video, the session keys are removed instead of written.
- The **demo project is never autosaved**.
- On startup, if any of the transcript, clips or video keys hold data, the *Welcome back* dialog asks whether to load or discard them. Autosave starts only after that choice, otherwise an early flush would overwrite the saved session with an empty one.
- Each key is parsed on its own when restoring, so one corrupted key cannot block the rest.

## Service worker cache

The PWA precaches the app files (`js`, `css`, `html`, `ico`, `png`, `svg`, `webmanifest` and `mp4`, which includes the demo video) with Workbox. The service worker uses `registerType: "prompt"`: a new version waits until the user clicks **Update available** in the footer.

## Where each kind of data ends up

| Data | Memory | Local storage | IndexedDB | Project file |
| --- | --- | --- | --- | --- |
| Transcript, clips, selection | Yes | Yes | No | Yes |
| AI suggestions | Yes | Yes | No | No |
| Video file | Yes (object URL) | No | No | No |
| Video name and duration | Yes | Yes | No | Yes |
| Video file handle | No | No | Yes | No |
| Volume and mute | Yes | Yes | No | No |
| AI key and model | No (read on demand) | Yes | No | No |
