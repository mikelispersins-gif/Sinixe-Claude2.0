---
name: advanced-animation
description: Build detailed 2D, 2.5D, and 3D animation with character rigs, procedural motion, camera choreography, and deterministic rendering.
---

# Advanced Animation

Use this skill when simple slides or basic transforms are not enough: character acting, expressive movement, detailed illustrations, 3D scenes, camera work, or complex choreography.

## Choose the right approach

- **Remotion + React/SVG/Canvas:** precise frame-based motion graphics, UI animation, typography, and composited scenes.
- **GSAP:** choreographed timelines, staggered motion, and complex easing; keep it deterministic during rendering.
- **Lottie:** reusable vector character/UI animation when a suitable animation asset already exists.
- **Three.js / React Three Fiber:** real-time 3D scenes, lighting, materials, cameras, and simple rigs.
- **Blender:** detailed modeling, rigging, character animation, lighting, and offline 3D rendering; requires Blender installed.
- **Spine / Rive:** 2D character rigs and state-driven animation when the required editor/runtime is available.

Do not claim any runtime or asset is installed until checked. Prefer the smallest toolchain that can achieve the requested result.

## Character animation workflow

1. Define the character silhouette, proportions, rig hierarchy, and movement style.
2. Plan key poses before in-between motion: anticipation, action, follow-through, and settle.
3. Use separate controls for root, torso, head, arms, hands, legs, and facial features where appropriate.
4. Add secondary motion (hair, clothing, accessories) only after the primary action reads clearly.
5. Use arcs, weight shifts, contact poses, and foot planting to avoid floating or sliding.
6. Animate facial expression and gaze to support the action, not randomly.
7. Preview at the final frame rate and inspect the whole action, not only still frames.

## 3D scene workflow

- Establish scale, camera, focal length, lighting, and a consistent coordinate system.
- Use simple proxy geometry first; replace it with detailed assets after timing and composition work.
- Use a small number of motivated lights and readable materials.
- Keep render complexity appropriate to available CPU/GPU memory.
- Use deterministic frame/time inputs. Avoid uncontrolled timers or random values in final renders.
- Render a low-resolution preview before a high-quality export.

## Quality checklist

- Clear silhouettes and readable poses.
- No limb intersections, broken joints, foot sliding, sudden scale changes, or camera clipping.
- Smooth acceleration/deceleration without mechanically uniform motion.
- Consistent character design and object scale between shots.
- Stable shadows, lighting, and materials.
- Motion remains readable at the target phone size.

## Honest limits

If a rig, 3D runtime, model, or rendering hardware is missing, state the missing dependency and produce a lightweight fallback or setup plan. Do not claim code-authored motion graphics are equivalent to professional character animation.
