---
title: Data formats
description: The transcript line, clip and suggestion data model, the JSON and EDL export layouts, and the .clpproj project file envelope.
---

## Data model

### Transcript line

```js
{ inicio: "00:00:09", fin: "00:00:12", transcripcion: "Okay first we need wood" }
```

Times are kept as the strings from the CSV. `index` (the position in the transcript, starting at 0) is added when a line is selected.

### Clip

Built by `buildClip(lines, name, timestamp)` in `src/lib/clips.js`.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | Trimmed; `"Untitled Clip"` when blank. |
| `inicio` | string | Start of the **first** selected line (by `index`). |
| `fin` | string | End of the **last** selected line. |
| `duration` | string | `HH:MM:SS`; negative spans clamp to zero. |
| `totalSeconds` | number | Duration in seconds. |
| `lines` | number | How many lines were selected. |
| `transcriptions` | array | The selected lines, sorted by `index`, each with its `index`. |
| `timestamp` | string | ISO creation time, supplied by the caller (`lib` has no clock). |

AI clips add `origin: "ai"`, `model` and `reason`. `renameClip` keeps these; `saveClip` rebuilds the clip with `buildClip`, which drops them, except when a loaded suggestion's lines are unchanged.

### Suggestion

A staged clip with the same shape as an AI clip. Suggestions live in `project.suggestions` until used, discarded or cleared.

## JSON export

`clipsToJson(clips)` returns the clips pretty-printed with two-space indentation, **without internal fields**.

```json
[
  {
    "name": "string",
    "inicio": "HH:MM:SS",
    "fin": "HH:MM:SS",
    "duration": "HH:MM:SS",
    "totalSeconds": 0,
    "transcriptions": [
      { "inicio": "HH:MM:SS", "fin": "HH:MM:SS", "transcripcion": "string" }
    ]
  }
]
```

Not exported: `lines`, `timestamp`, line `index`, and the AI fields `origin`, `model` and `reason`. `totalSeconds` falls back to `0` when missing. The file is served as `clips.json` (`application/json`).

## EDL export

`clipsToEdl(clips)` returns a marker-style Edit Decision List (`Timeline 1.edl`, `text/plain`).

```text
TITLE: Timeline 1
FCM: NON-DROP FRAME

<n>  001      V     C        <in> <in+1f> <in> <in+1f>
<first line text> |C:<Resolve color> |M:<clip name> - <Start|End> |D:1
```

- **Two events per clip**: `Start` at the clip's `inicio`, `End` at its `fin`. Events are numbered `001`, `002`, ... across the whole file.
- **One frame long**: the out point is the in point with the frames field set to `01`.
- **One-hour offset**: `timecodeToEdl` adds one hour (`MM:SS` is treated as `00:MM:SS`) and always writes `:00` frames. Unparseable input becomes `01:00:00:00`.
- **Comment**: the text of the clip's first line, then `|C:` color, `|M:` marker name and `|D:1` duration.
- **Colors** cycle by clip index through 16 names: Blue, Cyan, Green, Yellow, Red, Pink, Purple, Fuchsia, Rose, Lavender, Sky, Mint, Lemon, Sand, Cocoa, Cream (each prefixed `ResolveColor`).
- The marker logic is adapted from [Marker Converter by Enbyss](https://www.enbyss.com/tools/marker-converter).

## Project files (`.clpproj`)

Defined in `src/lib/projectFormat.js` (envelope, no I/O) and `src/services/projectFile.js` (gzip and file handling).

### Envelope

```json
{
  "format": "clipperino-project",
  "schemaVersion": 1,
  "appVersion": "2.6.0",
  "savedAt": "2026-12-09T20:00:00.000Z",
  "data": {
    "transcriptions": [],
    "clips": [],
    "selectedTranscriptions": [],
    "videoMetadata": { "name": "stream.mp4", "duration": 2530.4 },
    "lastViewedLineIndex": 12
  }
}
```

| Field | Notes |
| --- | --- |
| `format` | Must equal `clipperino-project`; anything else is rejected as *Invalid or unrecognized project file*. |
| `schemaVersion` | Currently `1`. |
| `appVersion`, `savedAt` | Informational. |
| `data` | The session. Fields of the wrong type are ignored on load. |

### Encoding

- Saved as **gzip-compressed JSON** (`application/gzip`) when `CompressionStream` and `DecompressionStream` exist, otherwise as plain JSON (`application/json`).
- Reading tries gzip first and falls back to plain JSON, so both forms open everywhere and **version 1 files stay compatible**.
- The file name is the user's text with control characters removed, `<>:"/\|?*` replaced by `_`, trimmed, limited to 100 characters and given the `.clpproj` extension. The suggested name is `clipperino-<video base name>-<YYYY-MM-DD>` (video name sanitized to letters, digits, `-` and `_`, up to 60 characters).

### What a project does not contain

The video, AI suggestions, the volume and the AI settings. Opening a project clears the loaded video and restores only its name and duration so the Preview tab can ask for the matching file.
