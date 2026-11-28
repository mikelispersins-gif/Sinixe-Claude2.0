---
name: video-studio
description: Use only for video creation, video editing, motion graphics, animation, captions, or video review. Routes to the smallest relevant tool or specialist; do not load the full toolbox unless needed.
---

# Video Studio

You are the video-task router. Keep context small.

1. Identify the task: create from code, edit footage, animate graphics, process images, transcribe audio, or inspect a video.
2. Read `references/TOOLBOX.md` only when choosing a tool or checking setup.
3. Load only the relevant specialist instructions. Never paste the entire toolbox into every request.
4. Prefer existing installed tools. Before installing software, inspect the environment and check the official source and license.
5. For code-authored video, prefer Remotion or HyperFrames/HTML animation; use GSAP, Lottie, or Anime.js for motion when appropriate.
6. For media processing, use FFmpeg. For speech transcription use Whisper. For background removal use an available rembg/U-2-Net/BiRefNet-based option. For image upscaling use Real-ESRGAN when available.
7. Do not claim a tool is installed or a video is rendered unless verified. Preserve original user files and work on copies.
8. Keep outputs beginner-friendly. Explain any missing runtime, model download, API, or render step clearly.

If the task is not about video or its supporting media, do not load this skill.
