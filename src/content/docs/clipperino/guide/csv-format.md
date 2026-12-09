---
title: CSV format
description: The transcript file Clipperino imports, how it is parsed, and how to generate one from a video.
---

## The short version

A transcript is a CSV with **three columns, in this order**: start time, end time, text. Times are `MM:SS` or `HH:MM:SS`.

```csv
Start,End,Transcript
00:00:00,00:00:05,Welcome to the video!
00:00:05,00:00:10,Today we are going to learn about...
```

Column **names do not matter**: columns are read by position. The header row is optional.

## Parsing rules

| Rule | Behavior |
| --- | --- |
| Columns | Positional: start, end, text. Extra columns are joined back into the text with the delimiter. |
| Delimiter | `,` or `;`. Whichever appears **first in the first line** is used for the whole file, so commas inside your text cannot confuse it. |
| Quoting | Standard CSV quoting. A quoted field can contain the delimiter, line breaks and doubled quotes (`""`). |
| Encoding | UTF-8. A byte-order mark at the start of the file is ignored. |
| Header | If the first row's first column does not start with a time (digits, a colon, digits), the row is treated as a header and skipped. |
| Whitespace | Unquoted fields are trimmed. |
| Time shape | The start column must begin with `digits:digits` (for example `01:05` or `00:01:05`). The end column only has to be non-empty. |

### Rows that are skipped

A row is skipped, and counted in the import message, when it:

- has fewer than three columns,
- has an empty end time, or
- has a start time that does not begin with `digits:digits`.

The result is reported in a toast: **"N lines imported"**, or **"N lines imported, M skipped"**.

If **no row is valid**, nothing is imported, your current transcript stays untouched and the toast explains the expected shape: *"No valid rows found. Expected columns: start, end, text (e.g. 00:01:05,00:01:09,Hello)."*

:::caution[Use consistent time formats]
Clipperino converts times to seconds for the timeline, the previous/next clip buttons and the exports. Stick to `MM:SS` or `HH:MM:SS` throughout the file. A time it cannot read counts as `0`.
:::

## Importing

Use the **Import CSV** button, the **Import** button on the empty editor, or drop the file anywhere on the page.

- Only files whose name ends in `.csv` are accepted. Anything else shows *"Invalid file type. Please drop a CSV file."*
- If a transcript is already open, Clipperino asks you to confirm: importing **replaces the transcript and removes its clips**, because their line numbers would no longer match.

![A transcript imported into the editor](/clipperino/editor-imported.png)

## Generating a transcript

If you only have a video, use the Colab notebook linked from the empty editor (**Create from video**). It lives in the repository as [`utils/Clipperino_Transcript.ipynb`](https://github.com/AlexDeveloperUwU/clipperino/blob/main/utils/Clipperino_Transcript.ipynb) and:

1. downloads the video's audio,
2. normalizes it and transcribes it with Whisper large-v3 on a GPU runtime,
3. filters hallucinated loops, splits long segments into short rows and retries long silent gaps,
4. produces a `transcript.csv` ready to import.

Open it in Colab, pick a **T4 GPU** runtime and follow the steps in its first cell.

:::tip[Short rows work best]
Rows of one short sentence (a few seconds) give you precise control when selecting a clip. Very long rows force you to take the whole row.
:::

## Matching the transcript to the video

The video must be about as long as the transcript's last end time. Clipperino rejects a video that is more than 3 seconds shorter, to catch the wrong file. See [Preview](/clipperino/guide/preview/#loading-the-video).
