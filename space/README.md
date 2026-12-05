---
title: Tosa Tale
emoji: 🗣️
colorFrom: blue
colorTo: red
sdk: docker
app_port: 7860
pinned: false
---

Stemme-server til Tosa (lær færøsk): færøsk oplæsning (Meta MMS-TTS, CC-BY-NC 4.0) og færøsk talegenkendelse (Ravnur / Reykjavík University, wav2vec2, CC-BY 4.0).

- `POST /tts` med `{"text": "...", "rate": 0.9}` → WAV
- `POST /stt` med lyd i body → `{"text": "..."}`
