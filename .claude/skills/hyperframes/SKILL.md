---
name: hyperframes
description: Create and edit MP4 videos from HTML, CSS, JavaScript, and existing footage using HyperFrames. Use for agent-authored video scenes, kinetic typography, social clips, and footage-based edits.
---

# HyperFrames video workflow

Use HyperFrames when the user wants a video project that can be changed through code and rendered as an MP4, especially when editing supplied footage or creating web-style motion graphics.

## Setup

HyperFrames is an external dependency and is not installed merely by adding this skill. Official project: https://github.com/heygen-com/hyperframes

For a project that has Node.js and npm available, the documented agent-skill installation command is:

```bash
npx skills add heygen-com/hyperframes
```

The documented CLI project setup is:

```bash
npx hyperframes init my-video
```

Check the official quickstart before running commands because Node.js version requirements and CLI details may change.

## Workflow

1. Ask for the target format only if it is unclear: 16:9 landscape, 9:16 vertical, or 1:1 square.
2. Inspect supplied footage and assets; preserve originals and work on copies.
3. Build a clear storyboard with scene durations, text, media, transitions, and audio cues.
4. Use HTML/CSS/JavaScript scenes for precise typography, layouts, and motion.
5. Preview the project, check every scene, and fix timing, overflow, and readability.
6. Render MP4 and verify the exported file exists and plays.
7. For edits, preserve the original footage and make requested changes in the project rather than flattening everything prematurely.

## Quality checklist

- Strong opening in the first 1–2 seconds.
- Clear visual hierarchy and readable text on phones.
- Consistent typography, spacing, and color palette.
- Motion has easing and purpose; avoid random effects.
- Cuts and transitions follow the rhythm of the audio.
- Captions stay clear of platform UI safe areas.
- Check audio levels, clipping, and silence.
- Verify final duration, resolution, frame rate, and export.

Do not claim HyperFrames is installed or available until its runtime and skill are actually present in the execution environment. Do not invent AI video-generation model access; HyperFrames is a project/rendering framework, not itself a guarantee of generated realistic footage.
