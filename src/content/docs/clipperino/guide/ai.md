---
title: AI suggestions
description: Get a shortlist of clip candidates from Google Gemini using your own free API key, then review and keep the ones you like.
---

AI suggestions are **optional**. Clipperino asks a Google Gemini model to read your transcript and propose clip candidates. You stay in control: suggestions are only a shortlist until you turn them into clips yourself.

![Suggestions staged next to saved clips](/clipperino/ai-suggestions.png)

## What you need

- A transcript imported in the Editor (the buttons are hidden in the demo project).
- A **Gemini API key**. A free key is available from [Google AI Studio](https://aistudio.google.com/apikey).
- An internet connection.

:::caution[Privacy]
This is the only feature that sends data out of your browser. **The whole transcript text** is sent to Google's Gemini API with your key. On the free tier Google may use prompts to improve its models, so do not send transcripts you want kept private. The model never sees your video, only the text.

Clipperino shows this notice once, before the first request, with a **Send and don't ask again** button.
:::

## Setting up the key

1. In **Created Clips**, click the key icon next to **Suggest clips with AI** (or just click **Suggest clips with AI**, which opens the dialog when no key is saved).
2. Paste your key in **Gemini API key**.
3. Optionally change the **Model**. The default is `gemini-3.8-flash`.
4. Click **Suggest clips**.

![The AI settings dialog](/clipperino/ai-settings.png)

The key is stored **only in your browser** (in local storage, under `clipperino_ai`) and is sent to Google in a request header, never in a URL. **Remove key** in the same dialog deletes it. **Clear Data** does not delete the key.

## Asking for suggestions

Click **Suggest clips with AI**. A progress card says *"Asking the model... this can take a few minutes"* and offers **Cancel**. When the model answers, a toast tells you how many clips were suggested and the **Suggested by AI** section appears above your clips.

The prompt asks for 20 to 30 moments that would work as standalone social media clips (funny, surprising or quotable), each a range of 1 to 10 consecutive lines, with no overlaps, skipping greetings, technical trouble and dead air.

### What Clipperino filters out

The model's answer is validated before you see it. A suggestion is dropped if it:

- is malformed or points outside the transcript,
- is longer than **10 lines**,
- has an empty name, a name over 80 characters or a reason over 200 characters,
- overlaps a line already used by one of your clips, or overlaps an earlier suggestion.

If nothing usable is left you get *"The model found no usable clips. Try again; results vary."*

## Working with suggestions

Each suggestion card shows its name, an **AI** badge, the model's one-sentence reason, its times, duration and line count.

| Control | What it does |
| --- | --- |
| **Select** | Loads the suggestion's lines into *Current Selection* and marks the card **In selection**. You can adjust the lines, then click **Add Clip** (the name field is pre-filled). |
| **Discard** | Removes this suggestion. |
| Play icon | **Preview in the video**: scrolls the transcript to its first line and seeks the video to its start. |
| **Discard all** | Removes every suggestion. |

On the [Preview](/clipperino/guide/preview/) timeline, suggestions appear as **dashed violet blocks**; click one to jump to it.

When you save a suggestion as a clip:

- If you left its lines **unchanged**, the clip keeps its AI mark (an **AI** badge, with the reason shown as a tooltip).
- If you **changed** the lines, it becomes a normal clip.
- Either way the suggestion leaves the shortlist.

Suggestions are saved in your browser with the rest of your session, but they are **not** part of `.clpproj` project files or exports.

## When something goes wrong

| Message | Meaning | What to do |
| --- | --- | --- |
| *Google is busy, retrying (attempt N of 6)* | The API answered 429, 500 or 503. Clipperino retries up to 6 times with growing waits (10 s, 20 s, ...). | Wait, or **Cancel**. |
| **Google is still busy** | All retries failed. | **Try Flash Lite** (a lighter fallback model), **Try again**, or **Dismiss**. |
| **Google refused the request** | The key or request was rejected (HTTP 400, 401 or 403). | **Open AI settings** and check the key. |
| **Suggestions failed** | Any other error, or an answer that was not valid JSON. | **Try again** or **Dismiss**. |

:::tip[Treat it as a shortlist]
The model judges the transcript text only. Always check suggestions in **Preview** before keeping them.
:::
