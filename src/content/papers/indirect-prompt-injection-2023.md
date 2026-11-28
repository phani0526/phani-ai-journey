---
title: "Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection"
summary: "Showed that instructions planted in content an application retrieves, such as web pages, can take control of language-model applications."
authors: ["kai-greshake"]
year: 2023
firstAvailable: "2023-02"
venue: "AISec '23 (ACM Workshop on Artificial Intelligence and Security)"
identifiers: {"arxiv": "2302.12173"}
links: {"original": "https://arxiv.org/abs/2302.12173"}
introduces: ["indirect-prompt-injection"]
topics: ["security", "agentic-ai"]
problem: "Applications increasingly feed language models content from the web and other sources the attacker might control."
contribution: "A taxonomy of indirect prompt injection threats, such as data theft, worming and manipulated content, with demonstrations against real applications."
sources: [{"ref": "paper/indirect-prompt-injection-2023"}]
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
depth: "standard"
---
## In one sentence

An attacker doesn't need to talk to your AI; they only need it to read something they wrote.

## Why it mattered

The paper turned [prompt injection](/concepts/prompt-injection/) from a curiosity into a recognised security threat for [agents](/concepts/ai-agent/). See [indirect prompt injection](/concepts/indirect-prompt-injection/).
