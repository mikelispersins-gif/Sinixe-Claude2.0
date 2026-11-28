# Sinixe-Claude2.0

A beginner-friendly AI assistant project with on-demand skills, a code-based video engine, and Roblox game-development guidance.

## Claude usage and skills

- Claude usage efficiency: [claude-efficiency](.claude/skills/claude-efficiency/SKILL.md)
- Usage reports with ccusage: [ccusage](.claude/skills/ccusage/SKILL.md)
- Creating and organizing skills: [agent-skills](.claude/skills/agent-skills/SKILL.md)

Skills help Claude follow repeatable workflows and reduce unnecessary context loading. They do not increase subscription quotas or provide unlimited tokens.

## Video creation

- Video task router: [video-studio](.claude/skills/video-studio/SKILL.md)
- Storyboards, trailers, and editing: [video-production](.claude/skills/video-production/SKILL.md)
- Motion design: [motion-design](.claude/skills/motion-design/SKILL.md)
- HyperFrames guidance: [hyperframes](.claude/skills/hyperframes/SKILL.md)
- Remotion starter project: [video-engine](video-engine/README.md)
- Manual render workflow: [Render Sinixe demo video](.github/workflows/render-video.yml)
- Background removal with BiRefNet: [background-removal](background-removal/README.md)

## Roblox game development

- Luau and Roblox Studio development: [roblox-game-dev](.claude/skills/roblox-game-dev/SKILL.md)
- Gameplay design for obbies, tycoons, simulators, and more: [roblox-game-design](.claude/skills/roblox-game-design/SKILL.md)

These are development guides, not an installed Roblox Studio runtime or a finished Roblox game. Use Roblox Studio to build and test experiences.

## Render a demo video

On GitHub, open **Actions** → **Render Sinixe demo video** → **Run workflow**. When the run completes, download the `sinixe-demo-video` artifact.

The workflow installs FFmpeg on a temporary GitHub runner, installs the Remotion dependencies, renders an MP4, checks that the file exists, and inspects its duration with ffprobe.

## Important status

The source project and workflow are committed, but the MP4 has not yet been rendered or tested. GitHub Actions must be run to verify the complete pipeline. BiRefNet's Python script is optional and requires a separate Python/model setup; it is not part of the video-render workflow.
