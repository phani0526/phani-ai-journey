---
title: "AI Security"
summary: "Threats to AI systems and agents, and the engineering practices that defend against them."
order: 170
startHere: ["prompt-injection", "indirect-prompt-injection", "jailbreak", "tool-poisoning", "excessive-agency", "least-privilege"]
openQuestions: ["Can prompt injection be solved, or only mitigated?", "How should permissions be designed for agents that act on a user's behalf?"]
related: ["agentic-ai", "safety-and-alignment"]
editorial: {"status": "draft", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
---

AI security is about protecting AI systems, and the people and data around them, from attack and misuse. Language models and agents bring new kinds of vulnerability: **prompt injection**, where instructions hidden in data hijack a model; leaking secrets or private data; tools being misused; and agents with more power than they need.

Many defences come from established security engineering, such as least privilege, sandboxing, authorisation and keeping secrets out of reach, applied to a new kind of software component that follows instructions written in natural language.
