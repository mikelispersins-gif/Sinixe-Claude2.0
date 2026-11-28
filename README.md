# Sinixe-Claude2.0

A beginner-friendly AI assistant project with on-demand skills and a code-based video engine.

## Video engine

- Remotion starter project: [video-engine](video-engine/README.md)
- Manual render workflow: [Render Sinixe demo video](.github/workflows/render-video.yml)
- Background removal with BiRefNet: [background-removal](background-removal/README.md)
- On-demand video skill: [.claude/skills/video-studio/SKILL.md](.claude/skills/video-studio/SKILL.md)

## Render a demo video

On GitHub, open **Actions** → **Render Sinixe demo video** → **Run workflow**. When the run completes, download the `sinixe-demo-video` artifact.

The workflow installs FFmpeg on a temporary GitHub runner, installs the Remotion dependencies, renders an MP4, checks that the file exists, and inspects its duration with ffprobe.

## Important status

The source project and workflow are committed, but the MP4 has not yet been rendered or tested. GitHub Actions must be run to verify the complete pipeline. BiRefNet's Python script is optional and requires a separate Python/model setup; it is not part of the video-render workflow.
