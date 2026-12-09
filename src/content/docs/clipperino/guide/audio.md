---
title: Audio
description: Volume, mute and choosing the audio output device in the Preview tab, plus the limitations to know about.
---

Audio controls live on the right side of the transport bar in the **Preview** tab.

![Volume, mute and output device controls](/clipperino/transport.png)

## Volume and mute

- The **speaker button** mutes and unmutes. Its label changes between **Mute** and **Unmute**.
- The **Volume** slider goes from 0 to 100% in 5% steps. While muted, the slider shows 0.
- Your volume and mute state are **remembered between visits** in your browser (under `clipperino_volume`). They are stored separately from your project, so [Clear Data](/clipperino/guide/editor/#clearing-everything) does not reset them and they are not part of `.clpproj` files.

## Choosing where audio plays

The dropdown next to the volume slider is the **Audio output device** selector. It starts on **Default Output** and lists the speakers and headphones your browser can see.

1. Open the dropdown. The first time, the browser may ask for **microphone access**. This is only so that it can reveal the *names* of your devices; without permission the list shows generic names (**Speaker 1**, **Speaker 2**, ...). Clipperino does not record anything: it opens the microphone and immediately closes it.
2. Pick a device. A toast confirms **Audio output changed**.

This is useful for monitoring a clip on headphones while a stream plays on speakers, or for routing preview audio into a virtual cable.

## Limitations

| Limitation | Details |
| --- | --- |
| **Chromium only** | Switching output needs `setSinkId`, available in Chrome and Edge. Elsewhere the dropdown shows **Not Supported** (no device list API) or a toast says *"Audio output switching not supported in this browser"*. |
| **Device names need permission** | Without microphone permission you only get generic names. Denying it does not break anything. |
| **Selection is not remembered** | The chosen device is not saved. After a reload, playback starts on **Default Output** again. |
| **Preview audio only** | Clipperino plays the video you loaded. It does not export audio, and the clip exports contain no audio at all. |
| **No audio in the demo** | The bundled demo video has no sound track. Load your own video to test audio. |
| **Codecs are the browser's** | If a video plays without sound or not at all, its audio or video codec is not supported by your browser (for example some `.mkv`/`.avi` files). Convert it to H.264/AAC `.mp4`. |

:::note[Using clips for audio work]
The JSON export gives you each clip's start, end and text, and the EDL gives you marker timecodes. See [Export and projects](/clipperino/guide/export/).:::
