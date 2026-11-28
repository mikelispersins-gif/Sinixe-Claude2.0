# Video Studio toolbox registry

This is a routing and setup registry, not proof that every dependency is installed. Items marked **needs setup** must be installed/configured and tested in the execution environment before use. Load only the relevant section for the current task.

## Video skills and creative frameworks

| Item | Role | When to use | Status |
|---|---|---|---|
| claude-video / Claude Video Studio | Video-task director and specialist router | Choose a workflow and delegate to the right skill | Reference only; upstream integration not installed |
| HyperFrames | HTML/CSS/JS-to-video workflow | Web-authored scenes, kinetic text, motion graphics | Skill guidance added; runtime still needs setup |
| brag | Project launch-video skill built around HyperFrames | Make a short launch video from a code project or website | Needs setup |
| Remotion Skills | React-based video composition and rendering guidance | Timelines, reusable scenes, data-driven videos | Needs setup |
| GSAP Skills | Animation guidance for GSAP | Precise web animation and motion sequences | Motion-design skill added; GSAP runtime still needs setup |
| Video-Use | Video understanding/inspection workflow | Review, summarize, or reason about supplied video | Verify exact upstream project before installing |
| Charlie's Motion Skill Pack | Motion-design skill collection | Motion graphics and design-led animation | Verify exact upstream source and license |
| Lottie Web | Web playback of Lottie animations | Add lightweight vector animations to a web interface | Needs setup |
| Anime.js | JavaScript animation library | Animate DOM/SVG/canvas elements | Needs setup |
| Ponytail | Name supplied by user; identity not yet verified | Do not install until exact project/source is confirmed | Unverified |
| Video production | Storyboards and editing | Plan trailers, tutorials, game showcases, captions, and exports | Guide added |
| AI video production | Shot-by-shot AI video direction | Plan AI-generated scenes, prompts, and continuity | Guide added; model access depends on separate services |
| Realistic AI video (non-human) | Realistic scenery, objects, vehicles, animals, and environments | Use connected video-generation models; avoid photorealistic humans | Guide added; no generator is bundled or automatically connected |
| Advanced animation | Character acting, rigging, 2D/3D scenes | Detailed animation beyond simple transforms | Guide added; Blender/3D runtimes and assets need setup |
| Higgsfield Katana | Rebuild a reference edit with new permitted assets | Recreate an edit inside Claude | Guide added; requires official connector, account, and plan credits |
| Video QA | Frame sampling, playback, audio, and export checks | Review final renders honestly | Guide added; playback tools must be available |

## Audio, transcription, and media processing

| Item | Role | When to use | Status |
|---|---|---|---|
| Audio production | Voice, music, sound effects, mixing, and audio QA | Plan and mix video soundtracks | Guide added; TTS/music generation depends on connected tools |
| Whisper | Speech recognition/transcription | Create subtitles or transcripts from audio/video | Needs model/runtime setup |
| FFmpeg | Media processing and encoding | Trim, join, resize, convert, mix audio, add subtitles, export MP4 | Workflow installs it on a temporary GitHub runner; not installed on the user's phone |
| Web Audio API | Procedural sound synthesis | Create original simple tones and effects in browser-based projects | Browser/runtime required; not professional voice or music generation |

## Image processing and AI models

| Item | Role | When to use | Status |
|---|---|---|---|
| Rembg | Background-removal tool | Remove image backgrounds | Needs setup |
| U-2-Net | Segmentation model used by background-removal workflows | Foreground/background separation | Model/runtime setup |
| backgroundremover | Background-removal package/tool | Remove backgrounds from images or video frames | Needs setup |
| BiRefNet | Background/foreground segmentation model | Higher-quality subject extraction where supported | Optional Python script added; model runtime and weights still need setup |
| transparent-background | Background-removal Python package/workflow | Produce transparent PNG outputs | Needs setup |
| Real-ESRGAN | Image restoration and upscaling model | Upscale or restore images and frames | Model/runtime setup |

## Project and agent utilities

| Item | Role | When to use | Status |
|---|---|---|---|
| ccusage | Usage/cost reporting utility for Claude Code | Inspect daily, weekly, monthly, session, and 5-hour-block usage | Setup instructions added; does not increase limits |
| Graphify | Codebase knowledge-graph utility | Map project structure and relationships | Verify exact package/source before installing |
| Agent Skills | Reusable skill format and workflow packages | Create, select, and maintain task-specific Claude capabilities | Guide added; skills are instructions, not extra tokens or installed runtimes |
| Graphify | Local-first codebase knowledge graph | Map large/unfamiliar repositories and trace dependencies | Skill guide added; CLI requires separate installation and testing |
| Claude efficiency | Context and workflow efficiency | Reduce wasted context and plan usage | Guide added; does not increase quotas |
| Claude Usage Optimizer | Lean context, focused reads, concise output, and task execution | Reduce unnecessary Claude Code usage | Guide added; does not increase quotas |
| Ponytail | Minimal, complete coding changes without over-engineering | Coding, bug fixes, refactoring, and reviews | Skill guide added; official plugin/hooks are not installed |
| Context toolkit | Optional Graphify and Context Compress integrations plus built-in context habits | Large codebases or oversized terminal output | Guide added; optional tools are not installed or tested |

## Skills added to this repository

- `.claude/skills/hyperframes/SKILL.md` — HyperFrames setup and workflow.
- `.claude/skills/motion-design/SKILL.md` — Remotion, GSAP, Lottie, Three.js, Anime.js, and FFmpeg motion design.
- `.claude/skills/ai-video-production/SKILL.md` — AI video storyboards, prompts, continuity, and production.
- `.claude/skills/realistic-ai-video/SKILL.md` — realistic non-human footage workflow; explicitly avoids photorealistic humans.
- `.claude/skills/advanced-animation/SKILL.md` — character acting, 2D/3D animation, rigging, and rendering.
- `.claude/skills/audio-production/SKILL.md` — audio planning, voice, music, sound effects, and mixing.
- `.claude/skills/higgsfield-katana/SKILL.md` — optional Higgsfield Katana workflow and cost guardrails.
- `.claude/skills/video-qa/SKILL.md` — frame sampling, playback, audio, and export checks.
- `.claude/skills/claude-usage-optimizer/SKILL.md` — minimize unnecessary context, repeated reads, tool calls, and output.
- `.claude/skills/context-toolkit/SKILL.md` — evaluate optional context tools and built-in context controls.
- `.claude/skills/graphify/SKILL.md` — map large codebases and query dependencies with Graphify.
- `.claude/skills/ponytail/SKILL.md` — minimal-change coding workflow, with correctness and safety preserved.
- `.claude/skills/ponytail/SKILL.md` — minimal-change coding workflow, with correctness and safety preserved.

These are Claude instructions, not installed third-party runtimes. Hosted generation requires a separately connected provider. HyperFrames, GSAP, Blender, and other runtimes need setup in the environment that will render videos.

## Routing rules

- **Realistic footage:** use Realistic AI Video for scenery, objects, vehicles, animals, and environments; avoid photorealistic humans by default.
- **Plan AI-generated scenes:** use AI Video Production for shot lists, prompts, and continuity.
- **Detailed character animation or 3D:** use Advanced Animation; check whether Blender/Three.js/rig assets are available.
- **Code-authored video:** use Remotion or HyperFrames; use GSAP/Anime.js for motion and Lottie for existing vector animations.
- **Voice, music, and sound effects:** use Audio Production; verify the TTS/music provider exists and check rights/cost.
- **Recreate a reference edit:** use Higgsfield Katana only when its official connector is configured and the user approves any credit cost.
- **Check a final export:** use Video QA; distinguish metadata, sampled frames, full playback, and audio listening.
- **Make a launch video:** use brag only if installed and its source is verified.
- **Edit or convert footage:** use FFmpeg.
- **Transcribe speech / captions:** use Whisper, then FFmpeg or the chosen renderer.
- **Remove backgrounds / upscale:** choose one supported workflow and verify its model/runtime.
- **Check Claude usage:** use ccusage.
- **Reduce usage waste:** use Claude Usage Optimizer for focused reads, lean context, fewer redundant tool calls, and compact answers.
- **Keep coding changes lean:** use Ponytail for minimal, complete implementations; the repository contains the skill guide, not the upstream plugin or lifecycle hooks.
- **Explore optional context tools:** use Context Toolkit; consider Graphify only for large/unfamiliar repos and Context Compress only for very large tool outputs. Compare actual usage before keeping either.
- **Map a codebase:** use Graphify only when installed and the repository is large or unfamiliar; verify graph findings against source files.

## Installation safety and verification

1. Prefer official upstream repositories and documented package registries.
2. Check license, maintenance status, install scripts, dependencies, and permissions before adding third-party code.
3. Never commit API keys, access tokens, private footage, or model credentials.
4. Large model weights are not source-code files; download them only when needed and confirm available storage.
5. Installing a skill is not installing its runtime or connecting a hosted service. Installing a runtime is not proof of a successful render.
6. After setup, run a small non-sensitive test and verify the output before marking an item installed.
7. Ask before paid generations or subscriptions; involve a parent/guardian for paid services when the user is a minor.

## Roblox game development

| Item | Role | When to use | Status |
|---|---|---|---|
| Roblox game development | Luau and Roblox Studio workflow | Script mechanics, UI, multiplayer systems, saving, debugging | Guide added; Roblox Studio/runtime is not installed here |
| Roblox game design | Gameplay and progression design | Plan obbies, tycoons, simulators, round-based games, and maps | Guide added |
| Luau | Roblox scripting language | Write and debug Roblox scripts | Use Roblox Creator Hub and Luau official docs |
| Rojo | Optional code-first Roblox project sync | Edit Roblox projects in a code editor and sync with Studio | Optional; requires separate setup |
