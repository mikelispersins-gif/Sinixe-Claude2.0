---
name: realistic-ai-video
description: Create realistic AI-generated footage workflows using connected video models, reference images, continuity controls, and safe low-cost previews.
---

# Realistic AI Video

Use this skill when the user wants lifelike footage, realistic people, cinematic locations, natural movement, or film-like shots.

## Capability check first

1. Inspect the tools, MCP servers, plugins, and environment actually available in this session.
2. Identify whether a real video-generation model is connected and can generate video (not just images).
3. Confirm supported input/output formats, duration, aspect ratios, reference-image support, and any visible credit cost.
4. If no video generator is connected, say so plainly. Do not describe a storyboard, still image, or code animation as generated realistic footage.
5. Never ask the user to paste API keys into chat or commit credentials. Use the provider's secure connection flow or environment secrets.

## Production workflow

1. Create a short shot list before generation. Each shot gets one main action, one camera move, and a clear duration.
2. Build a continuity sheet for each recurring character/location: visual traits, clothing, props, lighting, palette, and screen direction.
3. Use a user-provided reference image only when they have permission to use it. Keep references consistent between shots.
4. Write a prompt with subject, action, environment, lens/framing, camera movement, lighting, motion, realism cues, continuity constraints, and exclusions.
5. Generate one low-cost preview shot first. Check the displayed cost and ask before any paid generation or purchase.
6. Refine motion and composition before generating remaining shots.
7. Assemble selected clips in Remotion/HyperFrames/FFmpeg; match frame rate, color, aspect ratio, and audio.
8. Inspect transitions and continuity between clips. Avoid claiming perfect identity consistency; generative models can drift.

## Prompt structure

- Shot purpose and duration:
- Main subject and exact visible action:
- Environment and background activity:
- Framing, lens feel, and camera angle:
- Camera movement:
- Lighting, weather, and time of day:
- Natural motion details:
- Realism / texture cues:
- Continuity anchors:
- Negative constraints:
- Aspect ratio:

## If no generator is connected

Offer a truthful fallback:
- Build a polished motion-graphics or 2.5D scene in Remotion.
- Use licensed stock footage supplied by the user.
- Prepare model-ready prompts and a shot plan for a generator they can access.
Do not claim these fallbacks are equivalent to newly generated photorealistic footage.

## Safety and cost

- Do not generate deceptive footage intended to impersonate a real person or mislead viewers about real events.
- Avoid sensitive personal footage and private data.
- No subscriptions, purchases, or paid generations without explicit approval; for a minor, involve a parent/guardian in paid services.
- Never promise unlimited credits or guaranteed output quality.
