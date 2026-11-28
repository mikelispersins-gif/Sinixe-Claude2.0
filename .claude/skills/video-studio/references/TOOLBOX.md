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
| Video production | Storyboarding and editing principles | Plan trailers, tutorials, game showcases, captions, and exports | Guide added at `.claude/skills/video-production/SKILL.md`; uses existing video tools |
| AI video production | Shot-by-shot AI video direction and prompt writing | Plan AI-generated scenes, continuity, camera movement, and sound | Guide added at `.claude/skills/ai-video-production/SKILL.md`; model access depends on separate services |
| Higgsfield Katana | Rebuild a reference edit with new permitted assets | Recreate an edit from a reference video or preset inside Claude | Guide added at `.claude/skills/higgsfield-katana/SKILL.md`; requires Higgsfield connector and a paid plan |
| Video QA | Technical and creative export checks | Check timing, readability, audio, frame rate, and final files | Guide added at `.claude/skills/video-qa/SKILL.md`; actual playback tools must be available |

## Audio, transcription, and media processing

| Item | Role | When to use | Status |
|---|---|---|---|
| Whisper | Speech recognition/transcription | Create subtitles or transcripts from audio/video | Needs model/runtime setup |
| FFmpeg | Media processing and encoding | Trim, join, resize, convert, mix audio, add subtitles, export MP4 | Workflow installs it on the GitHub runner; not installed on the user's phone |

## Image processing and AI models

| Item | Role | When to use | Status |
|---|---|---|---|
| Rembg | Background-removal tool | Remove image backgrounds | Needs setup |
| U-2-Net | Segmentation model used by background-removal workflows | Foreground/background separation | Model/runtime setup |
| backgroundremover | Background-removal package/tool | Remove backgrounds from images or video frames | Needs setup |
| BiRefNet | Background/foreground segmentation model | Higher-quality subject extraction where supported | Optional Python script added in `background-removal/`; model runtime and weights still need setup |
| transparent-background | Background-removal Python package/workflow | Produce transparent PNG outputs | Needs setup |
| Real-ESRGAN | Image restoration and upscaling model | Upscale or restore images and frames | Model/runtime setup |

## Project and agent utilities

| Item | Role | When to use | Status |
|---|---|---|---|
| ccusage | Usage/cost reporting utility for Claude Code | Inspect daily, weekly, monthly, session, and 5-hour-block usage | Setup instructions added in `.claude/skills/ccusage/SKILL.md`; run locally with `npx ccusage@latest`; not a video renderer and does not increase limits |
| Graphify | Codebase knowledge-graph utility | Map project structure and relationships | Verify exact package/source before installing |
| Agent Skills | Reusable skill format and workflow packages | Create, select, and maintain task-specific Claude capabilities | Guide added at `.claude/skills/agent-skills/SKILL.md`; skills are instructions, not extra tokens or installed runtimes |
| Claude efficiency | Context and workflow efficiency | Reduce wasted context, improve prompts, plan usage, and protect secrets | Guide added at `.claude/skills/claude-efficiency/SKILL.md`; does not increase quotas |

## Skills added to this repository

- `.claude/skills/hyperframes/SKILL.md` — setup and workflow guidance for HyperFrames.
- `.claude/skills/motion-design/SKILL.md` — motion-design guidance for Remotion, GSAP, Lottie, Three.js, Anime.js, and FFmpeg.
- `.claude/skills/ai-video-production/SKILL.md` — AI video storyboards, shot prompts, continuity, and production workflow.
- `.claude/skills/higgsfield-katana/SKILL.md` — optional Higgsfield Katana workflow and connector/cost guardrails.
- `.claude/skills/video-qa/SKILL.md` — technical and creative video quality checks.

These are Claude instructions, not installed third-party runtimes. HyperFrames and GSAP still need their documented dependencies installed in the environment that will render videos.

## Routing rules

- **Create a video from code:** Remotion or HyperFrames; use GSAP/Anime.js for motion; Lottie for vector animation playback.
- **Plan AI-generated scenes:** AI Video Production for shot lists, prompts, and continuity.
- **Recreate a reference edit in Claude:** Higgsfield Katana, only when its official connector is configured and the user approves the displayed credit cost.
- **Check a final export:** Video QA before reporting it as complete.
- **Make a launch video from a project:** brag, if installed and its source is verified.
- **Edit or convert footage:** FFmpeg.
- **Transcribe speech / captions:** Whisper, then FFmpeg or the chosen renderer.
- **Understand an existing video:** Video-Use, only after verifying which project the user means.
- **Remove image backgrounds:** choose one supported workflow (for example rembg with a compatible model); do not install every model redundantly.
- **Upscale images or frames:** Real-ESRGAN.
- **Check Claude usage:** ccusage.
- **Understand a large codebase:** Graphify, after verifying the intended project.
- **Ponytail / Charlie's Motion Skill Pack / Video-Use / Graphify:** verify exact upstream repository, maintainer, license, and install steps before fetching or executing code.

## Installation safety and verification

1. Prefer official upstream repositories and documented package registries.
2. Check license, maintenance status, install scripts, dependencies, and permissions before adding third-party code.
3. Never commit API keys, access tokens, private footage, or model credentials.
4. Large model weights are not source-code files; download them only when needed and confirm available storage.
5. Installing a skill is not the same as installing its runtime or connecting a hosted service. Installing a runtime is not the same as rendering a video.
6. After setup, run a small non-sensitive test and verify the output file before marking an item installed.


## Roblox game development

| Item | Role | When to use | Status |
|---|---|---|---|
| Roblox game development | Luau and Roblox Studio workflow | Script mechanics, UI, multiplayer systems, saving, and debugging | Guide added at `.claude/skills/roblox-game-dev/SKILL.md`; Roblox Studio/runtime is not installed here |
| Roblox game design | Gameplay and progression design | Plan obbies, tycoons, simulators, round-based games, and maps | Guide added at `.claude/skills/roblox-game-design/SKILL.md` |
| Luau | Roblox scripting language | Write and debug Roblox scripts | Use Roblox Creator Hub and Luau official docs |
| Rojo | Optional code-first Roblox project sync | Edit Roblox projects in a code editor and sync with Studio | Optional; requires separate setup |

