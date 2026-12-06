---
id: q8gnktaa8v
title: "Design a real-time voice assistant"
---

- Pipeline: streaming speech-to-text, then an LLM (with tools), then streaming text-to-speech.
- Latency budget: aim for roughly 1-2 s from end of speech to first audio by streaming at every stage.
- Conversation handling: voice activity detection, interruption (barge-in) support, and short spoken-style responses.
- Reliability: fallbacks for noisy audio, confirmation for risky actions, and a text transcript for logging and evaluation.
- Metrics: word error rate, time to first audio, task success, and interruption handling quality.
