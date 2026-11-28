---
name: audio-production
description: Create, edit, mix, transcribe, and quality-check audio for videos using available audio tools.
---

# Audio Production

Use this skill for voiceover, sound effects, music beds, ambience, subtitles, and final video audio.

## Check available capabilities

- Inspect whether a voice/TTS generator, music generator, audio editor, or transcription model is actually connected.
- Distinguish generated audio from synthesized tones or code-created sound effects.
- If no voice generator is available, offer a voiceover script, timing sheet, or a clearly labeled synthetic placeholder; never claim a voice was generated.
- Do not claim to have listened to an audio file unless playback or audio-understanding is actually available.

## Build the soundtrack

1. Create an audio cue sheet with timecode, purpose, source, duration, and transition.
2. Prioritize intelligible dialogue; keep music and effects underneath it.
3. Use ambience to establish place, and sound effects to reinforce important actions.
4. Avoid constant effects, excessive loudness, harsh transitions, and clipping.
5. Use fades and room tone to prevent abrupt cuts.
6. Match cue timing to the video frame rate and scene boundaries.

## Tools

- **FFmpeg:** trim, normalize, mix, fade, convert, and mux audio/video.
- **Web Audio API / code synthesis:** simple original beeps, tones, and procedural effects; not a substitute for recorded instruments or professional music.
- **Whisper:** transcription and subtitle timing when installed.
- **TTS / voice generation:** use only a verified connected provider or locally installed model. Check voice rights, terms, and cost first.
- **Music generation:** use only an available authorized provider, or create original simple music with code. Do not imitate a living artist's voice.

## FFmpeg examples

Inspect audio streams:
```bash
ffprobe -v error -show_streams -select_streams a -of json input.mp4
```

Mix a voice track and music bed (adjust paths and levels):
```bash
ffmpeg -i video.mp4 -i voice.wav -i music.wav -filter_complex "[1:a]volume=1.0[voice];[2:a]volume=0.18[music];[voice][music]amix=inputs=2:duration=first:dropout_transition=2[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -shortest final.mp4
```

Create a gentle fade:
```bash
ffmpeg -i input.wav -af "afade=t=in:st=0:d=0.4,afade=t=out:st=8:d=1" output.wav
```

## Rights, privacy, and cost

- Use original or properly licensed music, sound effects, and voices.
- Do not clone a real person's voice without clear permission.
- Do not upload private recordings without the user's deliberate choice.
- Ask before paid generation or subscriptions; involve a parent/guardian for paid services when the user is a minor.
