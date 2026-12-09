---
title: Preview
description: Load your video, see your clips on an interactive timeline, scrub with snapping, jump between clips and show subtitles.
---

The **Preview** tab checks your clips against the real video. Nothing is uploaded: the video plays straight from your disk.

![The Preview tab with the video player and the clip timeline](/clipperino/preview.png)

## Loading the video

Use **Load Video** in the header, or drop a video file anywhere on the page.

| Browser | Behavior |
| --- | --- |
| Chrome, Edge (File System Access API) | The picker opens in your videos folder and Clipperino **remembers the file**, so after restoring a session the button reads **Re-import Video** and reopens it in one click. |
| Other browsers | A regular file dialog opens each time. |

Accepted video types: `.mp4`, `.m4v`, `.mov`, `.webm`, `.mkv`, `.avi` (also anything the browser reports as `video/*`). Whether it plays depends on your browser's codecs. See [Troubleshooting](/clipperino/guide/troubleshooting/).

When the video is ready a toast reports its name and length, for example *"Video loaded: stream.mp4 (00:42:10)"*.

### The wrong-video check

To stop you from pairing a transcript with the wrong file, Clipperino compares lengths. A video that is **more than 3 seconds shorter** than the transcript's last end time is rejected:

> Wrong video: short.mp4 is 00:05:00 long, but the transcript runs 00:42:10.

The previous video (if any) stays loaded. The check also runs the other way: if you import a longer transcript while a shorter video is loaded, the video is unloaded.

If a project remembers a video name and you load a different file, the toast adds *"The saved video was ..."*.

**Clear Video** unloads the video (after confirmation) and forgets the remembered file.

## Player controls

![The transport bar](/clipperino/transport.png)

| Control | What it does |
| --- | --- |
| Skip back / skip forward | **Previous Clip** / **Next Clip**. Jumps to the previous or next clip start (a 0.5 s tolerance avoids getting stuck on the clip you are at). With no earlier clip, *Previous* goes to the start; with no later one you get *"No more clips ahead"*. |
| Play / pause | **Play/Pause**. |
| **CC** | Toggles the subtitle overlay. It shows the transcript line for the current time, so you can read what is said. |
| Volume, output | See [Audio](/clipperino/guide/audio/). |

### Keyboard shortcuts

These work on the Preview tab only, and not while a text field is focused.

| Key | Action |
| --- | --- |
| `Space` | Play / pause (a focused button keeps its own `Space` behavior). |
| `←` / `→` | Seek 5 seconds back / forward. |

## The timeline

The timeline shows your whole video as a ruler with each clip as a **named block**, the playhead as a red line and the video length at the top right.

| Action | How |
| --- | --- |
| Jump to a clip | Click its block. A toast confirms *"Jumped to clip: name"*. |
| Scrub | Press on the ruler or timeline and drag the playhead. |
| Snap | While scrubbing, the playhead **sticks to clip edges** and a yellow **Snapped** marker shows when it does. |
| Zoom | **Zoom In** / **Zoom Out** buttons, or type a percentage in the zoom box (10% up to the maximum). The timeline scrolls horizontally when zoomed. |

Blocks for [AI suggestions](/clipperino/guide/ai/) are dashed and violet; clicking one previews it.

:::note[Timeline span]
The timeline covers the video, or the transcript and clips when they run longer, so it works even before a video is loaded. *"Import a transcript or load a video to see the timeline"* appears only when there is neither.
:::

## Help dialog

The **?** next to **Preview** summarizes these steps and links to the interactive tour.

![The Preview help dialog](/clipperino/help-preview.png)
