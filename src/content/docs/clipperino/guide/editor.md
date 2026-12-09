---
title: Editor
description: Select transcript lines, build named clips, edit them later, search the transcript and manage your session.
---

The **Editor** tab is where clips are made. It has three areas:

- **Transcripts** (top left): the full transcript table with search.
- **Current Selection** (bottom left): the lines you have selected right now.
- **Created Clips** (right): your saved clips, AI suggestions and the export buttons.

![The Editor tab with a transcript, a selection and saved clips](/clipperino/clip-list.png)

## Selecting lines

| Action | Result |
| --- | --- |
| Click a row (or its **Select** button) | Toggles that line in the selection. |
| `Shift` + click another row | Selects every free line between the last line you clicked and this one. A toast reports how many lines were added. |
| **Remove** in *Current Selection* | Drops a single line from the selection. |
| **Clear All** in *Current Selection* | Empties the selection (and leaves clip-edit mode). |

Selected rows are highlighted and their button reads **Selected**. Lines that already belong to a clip show **Used** and cannot be selected, so **two clips never share a line**. Clicking while you are highlighting text with the mouse does not toggle the row, so you can still copy text from the table.

![Lines selected in the transcript](/clipperino/editor-selection.png)

The table only renders the rows near the viewport, so transcripts with thousands of lines stay smooth. Use the **Scroll to Top** and **Scroll to Bottom** buttons in the table header to jump to the ends. The app also remembers the last line you worked on and scrolls back to it when you restore a session.

## Creating a clip

1. Select one or more lines.
2. Click **Add Clip** in *Current Selection*. With nothing selected you get the message *"Select at least one transcript to create a clip"*.
3. Type a name in the **Name Clip** dialog and press `Enter` (or click **Save Clip**). The dialog tells you how many lines the clip will contain.

![The Name Clip dialog](/clipperino/name-clip.png)

The new clip appears in **Created Clips** with:

- its **start** and **end** times,
- its **duration**,
- the text of its first line,
- its line count and its number (`#1`, `#2`, ...).

A blank name becomes **Untitled Clip**.

:::note[How a clip's times are calculated]
A clip starts at the start time of the **first** selected line and ends at the end time of the **last** selected line (by position in the transcript, not by the order you clicked). The clip keeps only the lines you selected, but its start and end span everything between them. Select contiguous lines unless you deliberately want to skip some.
:::

## Editing, renaming and deleting clips

Each clip card has three buttons in its top-right corner:

| Button | Title | What it does |
| --- | --- | --- |
| Pen | **Edit Content** | Loads the clip's lines into *Current Selection*, scrolls to its first line and marks the card **Editing**. Add or remove lines, then click **Update Clip** (the button label changes) and confirm the name. |
| Pencil | **Rename** | Opens a dialog to change the name. An empty name is rejected. |
| X | **Delete** | Asks for confirmation, removes the clip and frees its lines. |

While you edit a clip, its own lines are treated as free so you can reshuffle them. Clearing the selection cancels edit mode without changing the clip.

## Searching

Type in the **Search...** box in the table header.

- Matching starts at **2 characters**, after a short pause (300 ms).
- The match is **case-insensitive** and finds the text anywhere in a line.
- Matching lines are tinted and the matched text is highlighted.
- The counter shows the current result and the total (`3/12`).
- `Enter` or the down arrow jumps to the next result; the up arrow goes to the previous one. `Esc` or the X clears the search.

![Searching the transcript](/clipperino/search.png)

## Clearing everything

**Clear Data** (header, Editor tab) removes the transcript, the selection and every clip after a confirmation. It cannot be undone. It does **not** remove your AI key or your volume setting. See [Storage](/clipperino/technical/storage/).

## Keyboard and mouse summary

| Where | Input | Action |
| --- | --- | --- |
| Transcript table | Click | Toggle a line. |
| Transcript table | `Shift` + click | Select a range. |
| Search box | `Enter` | Next result. |
| Search box | `Esc` | Clear the search. |
| Name / rename dialogs | `Enter` | Save. |
| Any dialog | `Esc` or a click outside the dialog | Dismiss (the *Welcome back* dialog must be answered). |

Preview-tab shortcuts are listed in [Preview](/clipperino/guide/preview/#keyboard-shortcuts).

## Help dialog

The **?** next to **Editor** opens a four-step reminder of this workflow and a link to the interactive tour.

![The Editor help dialog](/clipperino/help-editor.png)
