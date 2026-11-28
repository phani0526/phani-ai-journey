---
title: "Prompt injection is named"
summary: "Simon Willison named \"prompt injection\", an attack in which untrusted text overrides a language model's instructions, after demonstrations against GPT-3."
date: {"start": "2022-09-12", "precision": "day"}
category: "publication"
eras: ["generative-era"]
lanes: ["nlp"]
people: [{"ref": "simon-willison", "role": "named the attack"}]
keyIdeas: ["prompt-injection"]
topics: ["security", "llms"]
depth: "standard"
sources: [{"ref": "willison-prompt-injection-2022"}]
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
---
## What happened

In September 2022, Riley Goodside shared examples of GPT-3 abandoning its instructions when the text it was given told it to. On 12 September 2022 Simon Willison wrote up the problem and called it **prompt injection**, by analogy with SQL injection.[^w]

## Why it matters

The name gave a security community a handle on a problem that grew far more serious once language models gained tools and became [agents](/concepts/ai-agent/). See [prompt injection](/concepts/prompt-injection/).

[^w]: Simon Willison, "Prompt injection attacks against GPT-3" (12 September 2022).
