---
name: animation
description: Create expressive 2D animation, character movement, animated explainers, countryball scenes, and motion sequences with clear timing and consistent designs.
---

# Animation Skill

Create animation that communicates an action, emotion, or idea clearly. Prioritize readable movement and consistent characters over excessive effects.

## Choose an approach

- **Remotion + React/SVG/CSS:** frame-accurate 2D scenes, titles, animated diagrams, and composited video.
- **GSAP:** coordinated timelines, staggered entrances, and complex motion when deterministic rendering is possible.
- **Lottie / Rive:** reusable vector animation or interactive character assets when the runtime and assets are available.
- **Three.js:** lightweight 3D scenes and camera movement.
- **Blender:** full 3D modeling, rigging, lighting, and animation; requires Blender to be installed.
- **Hand-drawn or sprite animation:** use consistent frames and clear key poses for simple 2D character acting.

Choose the simplest available tool that meets the visual goal. Never claim a tool is installed without checking.

## Plan each scene

Write a short scene plan with:
- What the audience should notice.
- Character/object positions and screen direction.
- The main action and emotional beat.
- Approximate duration and important key poses.
- Camera movement, background, and sound cues.
- How the scene transitions to the next one.

## Animate with intention

1. Establish a clear starting pose and silhouette.
2. Use anticipation before a major action.
3. Create readable key poses before adding in-between frames.
4. Give movement natural acceleration and deceleration; avoid constant mechanical speed.
5. Add follow-through and settling after the main action.
6. Use arcs and weight shifts where appropriate.
7. Keep camera movement motivated and avoid unnecessary shaking.
8. Add secondary motion only after the main action reads clearly.
9. Preview at the final playback size and frame rate.

## Character and countryball consistency

- Keep each character's shape, colors, flag layout, face, and accessories consistent across every shot.
- Use simple, readable expressions and poses.
- Keep characters fully inside the frame unless a deliberate entrance or exit is planned.
- Make eye direction and body orientation support the action.
- For countryballs, preserve recognizable flag geometry; do not invent extra symbols or distort the flag between frames.
- Avoid realistic human characters by default; use stylized characters, objects, scenery, and countryballs when suitable.

## Timing and camera

- Use holds to let a reaction or joke land.
- Use faster movement for energetic moments, but keep the action understandable.
- Avoid abrupt position jumps unless intentionally comedic.
- Maintain consistent screen direction across connected shots.
- Use camera pans, zooms, and parallax sparingly and keep the subject readable.

## Technical rules

- For Remotion, drive all animation from the frame clock and use deterministic frame-based values.
- Avoid uncontrolled timers, random values, and animation that changes between renders.
- Keep reusable characters, backgrounds, and motion components separate.
- Render a low-resolution preview before a full-quality export.
- Check for flicker, jitter, clipping, inconsistent scale, broken poses, and timing errors.
- Do not stack multiple animation libraries for the same element without a clear reason.

## When tools are missing

If the current chat cannot render animation, produce a storyboard, timing sheet, keyframe plan, sprite/frame plan, or complete source code for the available engine. Clearly distinguish a plan or code from a rendered animation file.
