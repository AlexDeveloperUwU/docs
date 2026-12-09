---
title: Export and projects
description: Download your clips as JSON or as an EDL for DaVinci Resolve, and save your whole session as a .clpproj project file.
---

Clipperino has two ways to take your work out of the app:

| What | For | Where |
| --- | --- | --- |
| **JSON** or **EDL** | Using your clips in other tools (scripts, video editors). | The two buttons at the bottom of **Created Clips**. |
| **Project file** (`.clpproj`) | Saving and reopening your whole session, moving it to another computer or making a backup. | **Save Project** / **Open Project** in the header. |

Both export buttons are disabled until you have at least one clip.

## JSON

Click **JSON** to download `clips.json`: a pretty-printed array with one object per clip, in the order you created them.

```json
[
  {
    "name": "Ghost in the house",
    "inicio": "00:00:09",
    "fin": "00:00:18",
    "duration": "00:00:09",
    "totalSeconds": 9,
    "transcriptions": [
      { "inicio": "00:00:09", "fin": "00:00:12", "transcripcion": "Okay first we need wood and lots of it" },
      { "inicio": "00:00:12", "fin": "00:00:15", "transcripcion": "Wait did you hear that noise behind me" },
      { "inicio": "00:00:15", "fin": "00:00:18", "transcripcion": "That was definitely not the cat" }
    ]
  }
]
```

| Field | Meaning |
| --- | --- |
| `name` | The clip's name. |
| `inicio` / `fin` | Start and end time, as in your CSV (Spanish names kept so files stay compatible with earlier versions of Clipperino). |
| `duration` | Length as `HH:MM:SS`. |
| `totalSeconds` | Length in seconds. |
| `transcriptions` | The selected lines: `inicio`, `fin` and `transcripcion` (the text). |

Internal data (line numbers, creation time, and AI details such as the model and reason) is **not** included. See the [data formats reference](/clipperino/technical/data-formats/) for the exact schema.

## EDL (DaVinci Resolve)

Click **EDL** to download `Timeline 1.edl`, an Edit Decision List of **colored markers**, two per clip: one at the start and one at the end.

```text
TITLE: Timeline 1
FCM: NON-DROP FRAME

001  001      V     C        01:00:09:00 01:00:09:01 01:00:09:00 01:00:09:01
Okay first we need wood and lots of it |C:ResolveColorBlue |M:Ghost in the house - Start |D:1

002  001      V     C        01:00:18:00 01:00:18:01 01:00:18:00 01:00:18:01
Okay first we need wood and lots of it |C:ResolveColorBlue |M:Ghost in the house - End |D:1
```

How to read it:

- Every marker is a **one-frame event**. It is a marker list, not a cut list: it does not contain the video itself or split your footage.
- The marker is named `<clip name> - Start` or `<clip name> - End` and its note is the clip's first line of text.
- Times are shifted by **one hour** (`00:00:09` becomes `01:00:09:00`) because Resolve timelines start at `01:00:00:00`. Frames are always `:00`.
- Colors cycle through 16 Resolve marker colors (Blue, Cyan, Green, Yellow, Red, Pink, ...), one color per clip, so a clip's two markers match.

### Using it in DaVinci Resolve

1. Put your video on a timeline that starts at `01:00:00:00` (the default).
2. Choose **File > Import > Timeline Markers from EDL...** and pick the file.
3. The clip starts and ends appear as colored markers on the timeline.

:::note[Premiere and other editors]
The in-app tooltip mentions Premiere. The file is a standard EDL with Resolve-style marker colors in the comments. Other editors may read the events, but the colors and marker names are Resolve conventions, and import in other programs has not been verified.
:::

## Project files

A **project file** saves everything needed to continue later or on another machine.

**Save Project** opens a dialog with a suggested name, `clipperino-<video name>-<date>`, and the `.clpproj` extension. Characters that are invalid in file names are replaced with `_`. The file is downloaded by your browser.

![The Save Project dialog](/clipperino/save-project.png)

**Open Project** (or dropping a `.clpproj` file on the page) restores the session. If you already have work open, you are asked to confirm because it **replaces your current transcript, clips and selection**. Afterwards the Editor tab opens and a *Project loaded* toast appears.

| Saved in the file | Not saved |
| --- | --- |
| Transcript, clips, current selection, last viewed line | The **video file itself** (only its name and duration) |
| Video name and duration | AI suggestions |
| | Volume, AI key and other settings |

After opening a project, load the video again in the Preview tab. Clipperino checks it against the remembered name and length. See [Preview](/clipperino/guide/preview/#loading-the-video).

The file is a gzip-compressed JSON document (plain JSON in browsers without compression support), and files from version 1 of Clipperino still open. Details in the [data formats reference](/clipperino/technical/data-formats/#project-files-clpproj).

:::tip[Autosave is not a backup]
The automatic session save lives in one browser on one computer and disappears if you clear site data. Save a `.clpproj` file for anything you care about.
:::
