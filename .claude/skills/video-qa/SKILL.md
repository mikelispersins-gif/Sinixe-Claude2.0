---
name: video-qa
description: Inspect rendered videos using frame sampling, playback, audio checks, and export metadata; report unverified checks honestly.
---

# Video Quality Assurance

Use this skill before calling a video finished or publishing an export.

## 1. Project and export checks

- Confirm the composition opens and all referenced assets exist.
- Check fonts, images, audio, and video files are included or intentionally external.
- Verify there are no missing dependencies or hidden credentials.
- Confirm intended duration, frame rate, dimensions, aspect ratio, and target platform.
- Confirm output exists and has a non-zero file size.

## 2. Inspect the moving picture

When FFmpeg is available, make a contact sheet from the actual export:

```bash
ffmpeg -i final.mp4 -vf "fps=1/2,scale=320:-1,tile=4x" -frames:v 1 contact-sheet.jpg
```

Extract short sequential clips or individual frames around transitions and complex movement:

```bash
ffmpeg -ss 00:00:03 -i final.mp4 -t 4 -vf "fps=12,scale=640:-1" review-%03d.jpg
```

Then:
- Inspect the opening, middle, ending, and every scene transition.
- Look for flicker, warping, inconsistent characters, accidental crops, unreadable text, clipping, and unexpected blank frames.
- Check captions for timing, spelling, and safe margins.
- Check mobile readability at the actual target display size.
- A contact sheet proves only sampled frames were inspected. It does not prove smooth motion or correct timing.

## 3. Playback review

- If a video player or video-understanding tool is available, watch the full export at normal speed.
- If playback is unavailable, state that full-motion review was **not checked**. Do not claim that frame sampling is equivalent to watching the video.
- Check the first and last frame, transitions, pauses, and any action whose timing matters.

## 4. Audio review

Inspect stream metadata and technical levels:

```bash
ffprobe -v error -show_streams -select_streams a -of json final.mp4
ffmpeg -i final.mp4 -vn -af volumedetect -f null -
ffmpeg -i final.mp4 -vn -af astats=metadata=1:reset=1 -f null -
```

- Listen to the full export when audio playback is available.
- Check clipping, abrupt cuts, silence, uneven loudness, dialogue intelligibility, and speech/music conflicts.
- If playback is unavailable, report listening as **not checked** even if metadata and loudness analysis passed.
- Confirm the user has permission to use all music, voices, and sound effects.

## 5. Technical export verification

Use FFmpeg/ffprobe to inspect codec, dimensions, frame rate, duration, and audio streams. Render a short preview before a long final render. Re-open or play the final export; a successful command alone does not prove the video looks or sounds correct.

## 6. Report truthfully

Use three statuses: **passed**, **failed**, and **not checked**. Separate:
- file/metadata verification,
- sampled-frame inspection,
- full-motion playback,
- audio playback/listening,
- subjective creative quality.

Never claim a render, playback review, audio listen, or upload succeeded unless it was actually verified. Include concrete issues and timecodes when possible.
