---
title: Troubleshooting
description: Messages you may see in Clipperino, what they mean and how to fix them, plus the known limitations.
---

## Importing

| Message or symptom | Cause | Fix |
| --- | --- | --- |
| *Invalid file type. Please drop a CSV file.* | The file name does not end in `.csv`. | Rename it or export a real CSV. |
| *No valid rows found. Expected columns: start, end, text...* | No row has three columns, a non-empty end time and a start time like `00:01:05`. | Check the [CSV format](/clipperino/guide/csv-format/). Make sure times are first and the delimiter is `,` or `;`. |
| *N lines imported, M skipped* | Some rows were missing a column or an end time, or had an unreadable start time. | Open the CSV and fix those rows, or ignore them. |
| All text ends up in the wrong column | The first line contains a different delimiter than the rest of the file. | Make the file use a single delimiter. The first `,` or `;` in line 1 decides. |
| Accented letters look broken | The file is not UTF-8. | Save the CSV as UTF-8. |
| *Replace the transcript?* | You already have a transcript. | Confirm only if you want to lose its clips. |

## Video

| Message or symptom | Cause | Fix |
| --- | --- | --- |
| *Wrong video: ... is ... long, but the transcript runs ...* | The video is more than 3 s shorter than the transcript. | Pick the video the transcript was made from. |
| *... is shorter than the new transcript ... and was unloaded.* | You imported a longer transcript while a shorter video was loaded. | Load the matching video. |
| **Re-import Video** instead of **Load Video** | The project remembers a video but the browser cannot keep the file. | Click it and pick the same file again. |
| *Could not open that video* | The file was moved, or permission was denied. | Pick it again. |
| The video shows but there is no picture or sound | The browser does not support the codec. | Convert to H.264/AAC `.mp4`. |
| *Unsupported file. Drop a .csv transcript, a video or a .clpproj project.* | You dropped another type of file. | Drop a `.csv`, a video or a `.clpproj`. |

## Clips and the editor

| Symptom | Cause | Fix |
| --- | --- | --- |
| A row says **Used** and cannot be selected | It already belongs to a clip. | Edit or delete that clip to free it. |
| *Select at least one transcript to create a clip* | **Add Clip** with an empty selection. | Select lines first. |
| *Clip name cannot be empty* | Renaming with a blank name. | Type a name. |
| The search finds nothing | Fewer than 2 characters typed. | Type at least 2 characters. |

## Saving and restoring

| Message or symptom | Cause | Fix |
| --- | --- | --- |
| *Storage limit reached - recent changes are not being saved...* | The browser's local storage is full. | Export your clips and save a `.clpproj` file. Remove other site data if needed. |
| *Nothing to save yet - load a transcript or create clips* | **Save Project** with an empty session. | Import a transcript first. |
| *Error opening project file* / *Invalid or unrecognized project file* | The file is damaged or is not a Clipperino project. | Use a file saved by Clipperino. |
| My work is gone after reopening | Site data was cleared, you used another browser or a private window, or you chose **Start fresh**. | Use project files for backups. |
| The demo does not keep my changes | The demo is never autosaved. | Use **Exit demo**, then import your own data. |

## AI suggestions

See the table in [AI suggestions](/clipperino/guide/ai/#when-something-goes-wrong). The most common cause of *Google refused the request* is a wrong or revoked API key.

## Audio

See [Audio](/clipperino/guide/audio/#limitations). Output selection needs Chrome or Edge.

## Screen size and browsers

- Clipperino is built for **tablets and larger**. Under 700 px wide it shows a notice, and the layout is not optimized for phones.
- Use a current Chrome or Edge for all features. Other browsers work but lack the remembered video file and audio output switching.
- If something behaves strangely after an update, click **Update available** in the footer so you are not running an old cached version.

## Known limitations

- The EDL is a **marker list**, not a cut list, and was designed for DaVinci Resolve.
- A line can belong to only one clip.
- AI suggestions are limited to 10 lines each and need your own Gemini key.
- The session autosave belongs to one browser; use `.clpproj` files to move between computers.
