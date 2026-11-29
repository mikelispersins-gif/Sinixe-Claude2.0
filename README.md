# Sinixe-Claude2.0

A beginner-friendly AI assistant project with on-demand skills, a code-based video engine, and Roblox game-development guidance.

## Claude Free setup

- Claude Free project instructions and quick reference: [CLAUDE-FREE-SETUP.md](CLAUDE-FREE-SETUP.md)
- This is a reusable prompt/knowledge setup for Claude.ai Free. It does not install Claude Code plugins or external software.

## Claude usage and skills

- Claude usage efficiency: [claude-efficiency](.claude/skills/claude-efficiency/SKILL.md)
- Usage optimization: [claude-usage-optimizer](.claude/skills/claude-usage-optimizer/SKILL.md)
- Usage reports with ccusage: [ccusage](.claude/skills/ccusage/SKILL.md)
- Optional context tools: [context-toolkit](.claude/skills/context-toolkit/SKILL.md)
- Minimal-change coding workflow: [ponytail](.claude/skills/ponytail/SKILL.md)
- Codebase knowledge graphs: [graphify](.claude/skills/graphify/SKILL.md)
- Creating and organizing skills: [agent-skills](.claude/skills/agent-skills/SKILL.md)
- Discovering and evaluating installable skills: [find-skills](.claude/skills/find-skills/SKILL.md)

The usage optimizer encourages focused file reads, fewer repeated tool calls, compact context, smaller targeted tests, and concise replies. Ponytail encourages minimal, complete code changes without cutting validation, security, or necessary tests. Graphify can map large or unfamiliar repositories into a queryable knowledge graph; its guide is included, but the CLI is not installed or tested here. This repository includes the skill guide only; the upstream Claude Code plugin and hooks must be installed separately. The context toolkit documents optional Graphify (for large codebases) and Context Compress (for oversized tool output); neither is installed or verified by adding the guide. In Claude Code, use /clear between unrelated tasks, /compact when context is crowded, and /context to inspect context usage. Skills and these workflow habits can reduce waste, but they do not increase subscription quotas, bypass usage limits, or guarantee a particular percentage saving.

## Video creation

- Video task router: [video-studio](.claude/skills/video-studio/SKILL.md)
- Storyboards and editing: [video-production](.claude/skills/video-production/SKILL.md)
- Dedicated video editing: [video-editing](.claude/skills/video-editing/SKILL.md)
- AI video storyboards and prompts: [ai-video-production](.claude/skills/ai-video-production/SKILL.md)
- Realistic non-human footage (scenery, objects, vehicles, animals): [realistic-ai-video](.claude/skills/realistic-ai-video/SKILL.md)
- General 2D animation and character scenes: [animation](.claude/skills/animation/SKILL.md)
- Detailed 2D/3D and character animation: [advanced-animation](.claude/skills/advanced-animation/SKILL.md)
- Music and sound sourcing (including TikTok sound discovery): [music-and-sound-sourcing](.claude/skills/music-and-sound-sourcing/SKILL.md)
- Voice, music, sound effects, and mixing: [audio-production](.claude/skills/audio-production/SKILL.md)
- Motion design: [motion-design](.claude/skills/motion-design/SKILL.md)
- Higgsfield Katana guide: [higgsfield-katana](.claude/skills/higgsfield-katana/SKILL.md)
- Video quality checks: [video-qa](.claude/skills/video-qa/SKILL.md)
- HyperFrames guidance: [hyperframes](.claude/skills/hyperframes/SKILL.md)
- Remotion starter project: [video-engine](video-engine/README.md)
- Manual render workflow: [Render Sinixe demo video](.github/workflows/render-video.yml)
- Background removal with BiRefNet: [background-removal](background-removal/README.md)

The video workflow avoids photorealistic AI humans by default because generated faces and movement can look unnatural. It focuses realistic footage on scenery, objects, vehicles, animals, and environments. The skills improve planning, editing, animation, tool selection, audio workflows, and honest quality checks. They do not themselves install a photorealistic video model, professional voice/music generator, Blender, or other runtime. Those require separate tools, accounts, and setup.

## Roblox game development

- Luau and Roblox Studio development: [roblox-game-dev](.claude/skills/roblox-game-dev/SKILL.md)
- Gameplay design for obbies, tycoons, simulators, and more: [roblox-game-design](.claude/skills/roblox-game-design/SKILL.md)

These are development guides, not an installed Roblox Studio runtime or a finished Roblox game. Use Roblox Studio to build and test experiences.

## Render a demo video

On GitHub, open **Actions** → **Render Sinixe demo video** → **Run workflow**. When the run completes, download the `sinixe-demo-video` artifact.

The workflow installs FFmpeg on a temporary GitHub runner, installs the Remotion dependencies, renders an MP4, checks that the file exists, and inspects its duration with ffprobe.

## Important status

The source project and workflow are committed, but the MP4 has not yet been rendered or tested. Higgsfield Katana is an optional hosted integration; this repository only contains usage guidance and does not connect an account or provide generation credits. GitHub Actions must be run to verify the complete pipeline. BiRefNet's Python script is optional and requires a separate Python/model setup; it is not part of the video-render workflow.
