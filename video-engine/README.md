# Sinixe Video Engine

A starter code-based video renderer using Remotion, with FFmpeg available in the GitHub Actions render environment.

## Local setup

Requirements: Node.js 20+ and FFmpeg.

```bash
cd video-engine
npm install
npx remotion browser ensure
npm run render
```

The finished demo is written to `out/demo.mp4`.

## Render on GitHub from a phone

1. Open the repository on GitHub.
2. Open the **Actions** tab.
3. Choose **Render Sinixe demo video**.
4. Tap **Run workflow**.
5. When it finishes, open the run and download the `sinixe-demo-video` artifact.

The workflow runs only when manually started. GitHub Actions usage limits and billing depend on the repository/account plan.

## What is included

- A 1920×1080, 30 fps animated demo composition.
- Remotion for code-authored scenes and animation.
- FFmpeg/ffprobe for media processing and output verification.
- A manual GitHub Actions workflow that renders and uploads an MP4 artifact.

This is a starter engine, not yet a full video editor or a text-to-realistic-footage AI model. Add scenes and editing features incrementally.
