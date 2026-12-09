---
title: Clipperino
description: A browser tool that turns timestamped transcripts into named clips, previews them against your video and exports them as JSON or EDL.
---

## What is Clipperino?

Clipperino is a web app for picking clips out of a long recording. You import a **timestamped transcript** (a CSV), select the lines you care about, group them into **named clips**, check them against your **local video** on an interactive timeline, and **export** them as JSON or as an EDL for DaVinci Resolve.

Everything runs in your browser. The transcript and the video never leave your computer (the only exception is the optional [AI suggestions](/clipperino/guide/ai/) feature, which sends the transcript text to Google when you ask for it).

![The Clipperino editor with a transcript, a selection and a saved clip](/clipperino/clip-list.png)

## Key features

- **CSV import** by button or drag and drop, with automatic delimiter detection (`,` or `;`).
- **Windowed transcript table** that stays fast with thousands of lines, with range selection (`Shift` + click) and search.
- **Clip management**: create, re-edit, rename and delete clips. A line can only belong to one clip.
- **Video preview** with a clip timeline (zoom, scrub with magnetic snapping, previous/next clip), subtitle overlay, volume and audio output selection.
- **Export** to JSON and to an EDL of colored markers for DaVinci Resolve.
- **Project files**: save and reopen the whole session as a compressed `.clpproj` file.
- **AI suggestions** (optional, bring your own Gemini key): a shortlist of clip candidates you review before keeping.
- **Autosave** in the browser and an installable, offline-capable **PWA**.
- **Interactive tour** on a bundled demo project.

## Quick start

1. Open Clipperino and click **Import CSV** (or drop a `.csv` file on the page). See the [CSV format](/clipperino/guide/csv-format/).
2. In the **Editor** tab, click lines to select them. `Shift` + click selects a range.
3. Click **Add Clip**, name it and save.
4. Open the **Preview** tab, click **Load Video** and pick the video that matches the transcript.
5. Click **JSON** or **EDL** in the *Created Clips* panel to download your clips.

:::tip[New here?]
Click **Demo Project** in the header (or **Take the interactive tour** from the welcome dialog) to try every feature on a ready-made project before using your own files.
:::

## Where to go next

| I want to... | Read |
| --- | --- |
| Get set up, install the app, try the demo | [Getting started](/clipperino/guide/getting-started/) |
| Prepare my transcript file | [CSV format](/clipperino/guide/csv-format/) |
| Create and edit clips | [Editor](/clipperino/guide/editor/) |
| Get clip candidates from an AI model | [AI suggestions](/clipperino/guide/ai/) |
| Watch my clips on a timeline | [Preview](/clipperino/guide/preview/) |
| Choose where audio plays | [Audio](/clipperino/guide/audio/) |
| Download clips or save my work | [Export and projects](/clipperino/guide/export/) |
| Fix a problem | [Troubleshooting](/clipperino/guide/troubleshooting/) |
| Understand how it is built | [Technical reference](/clipperino/technical/architecture/) |

## Browser support

Clipperino works in current Chromium-based browsers (Chrome, Edge) and falls back gracefully elsewhere. Some conveniences need Chromium:

- Remembering your video file between sessions (File System Access API).
- Choosing the audio output device (`setSinkId`).

The app targets tablets and larger screens. Under 700 px wide it shows a notice.

## Author

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
