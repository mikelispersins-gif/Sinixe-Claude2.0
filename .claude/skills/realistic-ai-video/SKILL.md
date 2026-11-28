---
name: realistic-ai-video
description: Create realistic AI-generated footage of environments, objects, vehicles, nature, architecture, and non-human subjects; avoid photorealistic humans.
---

# Realistic AI Video — Non-human subjects

Use this skill for realistic scenery, landscapes, architecture, weather, vehicles, machines, products, food, animals, and other non-human subjects.

## Human-subject rule

- Do not generate photorealistic or lifelike human characters by default.
- If a scene needs people for scale or background activity, use distant silhouettes, abstract figures, mannequins, or clearly stylized/cartoon characters.
- If the user specifically asks for realistic humans, explain that this project intentionally avoids them because generated human appearances can look unnatural. Offer a non-human or stylized alternative.
- Keep the main focus on environments, objects, camera movement, atmosphere, and visual storytelling.

## Capability check first

1. Inspect the tools, MCP servers, plugins, and environment actually available in this session.
2. Identify whether a real video-generation model is connected and can generate video (not just images).
3. Confirm supported formats, duration, aspect ratios, reference-image support, and visible credit cost.
4. If no video generator is connected, say so plainly. Do not describe a storyboard, still image, or code animation as generated realistic footage.
5. Never ask the user to paste API keys into chat or commit credentials. Use the provider's secure connection flow or environment secrets.

## Production workflow

1. Create a short shot list with one main action, one camera move, and a clear duration per shot.
2. Build continuity notes for locations, props, lighting, palette, weather, and screen direction.
3. Use reference images only when the user has permission to use them.
4. Write prompts with subject, environment, framing, camera movement, lighting, motion, realism cues, continuity constraints, and exclusions.
5. Generate one low-cost preview first. Check displayed cost and ask before any paid generation.
6. Refine motion and composition before generating remaining shots.
7. Assemble selected clips in Remotion/HyperFrames/FFmpeg; match frame rate, color, aspect ratio, and audio.
8. Inspect transitions and continuity between clips.

## Prompt structure

- Shot purpose and duration:
- Main non-human subject and exact visible action:
- Environment and background activity:
- Framing, lens feel, and camera angle:
- Camera movement:
- Lighting, weather, and time of day:
- Natural motion details:
- Realism / texture cues:
- Continuity anchors:
- Things to avoid (including photorealistic humans):
- Aspect ratio:

## If no generator is connected

Offer a truthful fallback:
- Build a polished motion-graphics or 2.5D scene in Remotion.
- Use licensed stock footage supplied by the user.
- Prepare model-ready prompts and a shot plan for a generator they can access.
Do not claim these fallbacks are equivalent to newly generated photorealistic footage.

## Safety and cost

- Do not generate deceptive footage intended to mislead viewers about real events.
- Avoid sensitive personal footage and private data.
- No subscriptions, purchases, or paid generations without explicit approval; for a minor, involve a parent/guardian in paid services.
- Never promise unlimited credits or guaranteed output quality.
