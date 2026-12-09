---
title: Getting started
description: Open Clipperino, try the demo project, take the tour and install it as an offline app.
---

## First run

The first time you open Clipperino a welcome dialog offers the **interactive tour**. You can skip it and explore on your own; it never appears again (the app remembers that you saw it in your browser's storage).

![The welcome dialog](/clipperino/welcome.png)

After the dialog, the **Editor** tab shows an empty transcript with three options:

| Button | What it does |
| --- | --- |
| **Create from video** | Opens the Colab notebook that transcribes a video and produces a ready-to-import CSV. See [Generating a transcript](/clipperino/guide/csv-format/#generating-a-transcript). |
| **Import** | Opens a file picker for a `.csv` transcript. |
| **Take the tour** | Loads the demo project and starts the interactive tour. |

![The empty editor](/clipperino/editor-empty.png)

## The two tabs

Clipperino has two workspaces, switched from the header. Both stay loaded, so your scroll position and your video survive tab switches.

| Tab | Purpose | Guide |
| --- | --- | --- |
| **Editor** | Import a transcript, select lines, build and manage clips, export. | [Editor](/clipperino/guide/editor/) |
| **Preview** | Load a video, see clips on a timeline, play and check them. | [Preview](/clipperino/guide/preview/) |

Each tab has a **?** button next to its name that opens a short in-app help dialog.

## Header buttons

| Button | Where | What it does |
| --- | --- | --- |
| **Save Project** | Always | Downloads the whole session as a `.clpproj` file. See [Export and projects](/clipperino/guide/export/#project-files). |
| **Open Project** | Always | Opens a `.clpproj` file, replacing the current session after confirmation. |
| **Demo Project** | Always (hidden while the demo is open) | Loads the bundled demo. |
| **Import CSV** | Editor, when there is no transcript | Imports a transcript. |
| **Clear Data** | Editor, when there is a transcript | Removes the transcript, selection and all clips after confirmation. |
| **Load Video** / **Re-import Video** | Preview, when no video is loaded | Opens a video. *Re-import Video* appears when the project remembers a video you have not reopened yet. |
| **Clear Video** | Preview | Unloads the video after confirmation. |

## Try the demo project

Click **Demo Project** in the header. It loads a short transcript, two sample clips and a small demo video so you can try selecting, previewing and exporting without your own files. A banner offers **Take the tour** and **Exit demo**.

- The demo is **never autosaved**, so it cannot overwrite your real session.
- Opening it replaces your current transcript, clips and video, so Clipperino asks for confirmation first if you have work open.
- **Exit demo** removes the demo transcript, clips and video.

![The demo project with its banner](/clipperino/demo.png)

### The interactive tour

The tour is a non-blocking overlay that follows the real interface. Each step waits for you to do the action it describes (select a range, save a clip, export, scrub the timeline...) and then advances by itself. You can go back or skip a step at any time; every step rebuilds the state it needs, so Back and Skip work from anywhere.

Start it from the welcome dialog, from the empty-editor **Take the tour** button, from the **Take the tour** link in the demo banner, or from the **Take the interactive tour** link in either help dialog.

## Your session is saved automatically

Clipperino autosaves your transcript, clips, selection, AI suggestions and video details in your browser (about 300 ms after each change, and when you leave the page). The next time you open the app on the same browser, a **Welcome back** dialog asks what to do:

- **Load previous session** restores everything.
- **Start fresh** discards the saved session.

![The Welcome back dialog](/clipperino/startup.png)

:::note[The video file is not stored]
Browsers cannot keep a video inside local storage. Clipperino stores only the video's **name and duration**. After restoring a session, load the video again in the Preview tab (see [Preview](/clipperino/guide/preview/#loading-the-video)).
:::

If the browser's storage quota is exceeded, a message tells you that recent changes are not being saved. Export your clips or save a project file.

## Install it and use it offline

Clipperino is a Progressive Web App. In Chrome or Edge, use the browser's **Install** option (address bar icon or menu) to add it as a standalone app. After the first load it works without a connection; a toast confirms **Ready to work offline**.

When a new version is available, an **Update available** button appears in the footer next to the version number. Click it to reload with the new version. The update never applies by itself, so you will not lose work in the middle of a session.

:::caution[Offline and AI]
The optional [AI suggestions](/clipperino/guide/ai/) need an internet connection. Everything else works offline.
:::
