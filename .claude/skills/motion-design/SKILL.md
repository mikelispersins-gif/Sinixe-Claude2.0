---
name: motion-design
description: Design polished motion graphics and cinematic animations with Remotion, GSAP, and optional Lottie/Three.js. Use when a video needs more sophisticated movement, transitions, titles, or 3D.
---

# Motion design workflow

Use this skill to make code-authored videos feel deliberate and professionally paced.

## Tool selection

- **Remotion**: primary renderer in this repository; use React components and frame-based timing for deterministic MP4 output.
- **GSAP**: use timelines for complex choreography, staggered entrances, kinetic typography, and coordinated scene elements.
- **Lottie**: use for reusable vector animations exported as JSON; it is a playback format/runtime, not a complete video editor.
- **Three.js / Remotion Three**: use for 3D scenes when the added complexity is justified.
- **Anime.js**: optional alternative for DOM/SVG/canvas animation; avoid stacking multiple animation libraries for the same element.
- **FFmpeg**: use for media conversion, trimming, compositing, audio mixing, and final inspection.

## Motion principles

1. Give each scene one main visual idea.
2. Establish hierarchy: hero subject first, supporting text second, details last.
3. Use easing and intentional timing; reserve overshoot and bounce for moments that benefit from them.
4. Prefer a few high-quality transitions over constant transitions.
5. Use parallax, depth, blur, particles, and camera movement only when they reinforce the story.
6. Synchronize important visual changes with voiceover, music, or sound effects.
7. Keep text readable at mobile size and respect vertical-video safe areas.

## Remotion implementation

- Use the existing `video-engine/` project as the renderer.
- Drive animation from Remotion's frame clock; do not rely on browser timers or nondeterministic animation.
- Use GSAP only where it can be controlled deterministically by the render timeline. Prefer Remotion frame-based interpolation for simple movement.
- Use Remotion's transition components for scene changes when appropriate.
- Reuse components for titles, lower thirds, captions, backgrounds, and transitions.
- Add a new composition instead of replacing the existing demo unless explicitly requested.
- Render a short preview first, then the full export.

## Before final export

Check for text clipping, inconsistent spacing, awkward easing, abrupt audio changes, black frames, incorrect aspect ratio, and missing media. Verify the exported MP4 rather than assuming a successful command means a valid video.

Official references:
- Remotion: https://www.remotion.dev/docs
- GSAP: https://gsap.com/docs/v3/GSAP/
- Remotion components and media: https://www.remotion.dev/docs/components
