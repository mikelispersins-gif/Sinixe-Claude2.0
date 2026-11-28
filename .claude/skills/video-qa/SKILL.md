---
name: video-qa
description: Inspect video projects and exports for technical quality, timing, readability, audio, and delivery requirements.
---

# Video Quality Assurance

Use this skill before calling a video finished or publishing an export.

## Project checks

- Confirm the composition opens and all referenced assets exist.
- Check fonts, images, audio, and video files are included or intentionally external.
- Verify there are no missing dependencies or hidden credentials.
- Confirm the intended duration, frame rate, dimensions, and aspect ratio.

## Visual review

- Inspect the opening, middle, ending, and every scene transition.
- Look for flicker, warping, inconsistent characters, accidental crops, unreadable text, clipping, and unexpected blank frames.
- Check that captions are correctly timed and remain inside safe margins.
- Check mobile readability at the actual target display size.

## Audio review

- Listen for clipping, abrupt cuts, silence, uneven loudness, and speech/music conflicts.
- Confirm the user has permission to use all music and sound effects.
- Keep dialogue intelligible and avoid unnecessarily loud effects.

## Export verification

When command-line tools are available:
- Use FFmpeg/ffprobe to inspect codec, dimensions, frame rate, and duration.
- Render a short preview before a long final render.
- Confirm the output file exists and has a non-zero size.
- Re-open or play the final export; a successful command alone does not prove the video looks correct.

## Reporting

Report checks as **passed**, **failed**, or **not checked**. Never claim a render, playback review, or upload succeeded unless it was actually verified.
