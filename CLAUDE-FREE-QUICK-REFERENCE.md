# Sinixe-Claude2.0 — Claude Free Quick Reference

This is a compact knowledge file for a Claude Free Project. It is not an executable installer.

## Main workflows

### Roblox game development
Use the Roblox guides for game design and Luau implementation. Work in small, testable systems: core loop, map/stages, checkpoints, hazards, UI, saving, polish. Provide complete scripts and exact Roblox Studio locations. Do not claim a game is tested unless it has been run in Roblox Studio.

### Video production
Start with purpose, audience, duration, format, and visual style. Create a storyboard and shot list first. Then choose a feasible method:
- Code-based motion graphics: Remotion/HyperFrames guidance where dependencies and a runtime are available.
- Motion graphics: use the motion-design/animation guides.
- Audio: use audio-production guidance.
- Review: use video-qa checks.
Clearly distinguish a storyboard, source project, preview, and final rendered MP4. Verify the output file and playback before calling it finished.

### Efficient coding and usage
- Identify the relevant files before reading.
- Read only the files needed for the current task.
- Make the smallest complete change.
- Avoid repeatedly printing entire files; summarize diffs.
- Test the changed area rather than rerunning unrelated work.
- Keep explanations short unless the user asks for detail.
- These practices reduce avoidable work but cannot change account usage limits.

## Repository skill guide map

- `claude-efficiency` — focused work and reduced repetition.
- `claude-usage-optimizer` — context and usage-conscious workflow.
- `ponytail` — minimal, complete code changes; guide only unless separately installed.
- `graphify` — codebase knowledge-graph workflow; guide only unless CLI separately installed.
- `find-skills` — discovering external skill repositories.
- `agent-skills` — authoring and organising skills.
- `video-studio` — selecting a suitable video workflow.
- `video-production` — planning, storyboards, and editing.
- `ai-video-production` — prompts and AI-video planning.
- `realistic-ai-video` — non-human realistic visuals such as environments and objects.
- `advanced-animation` — detailed 2D/3D animation planning.
- `audio-production` — voice, music, sound effects, and mixing guidance.
- `motion-design` — motion graphics and transitions.
- `video-qa` — checking video deliverables.
- `hyperframes` — HyperFrames workflow guidance.
- `roblox-game-dev` — Roblox Studio and Luau development.
- `roblox-game-design` — obbies, tycoons, simulators, and gameplay loops.

## External tools are separate

A guide or GitHub link is not an installed program. FFmpeg, Blender, regl, Blender MCP, Claude-Mem, Graphify CLI, Remotion dependencies, and hosted AI video services each require their own compatible environment, setup, and sometimes an account or permissions. Do not mark them installed based only on a link or a guide.

## Quick prompt

“Use the Sinixe-Claude2.0 project instructions. Choose only the relevant skill guide(s), inspect the files I provide, and tell me what you can actually do in this Claude Free chat. Work in small steps, conserve context, and never claim an installation, render, or test that you did not verify.”
