---
title: "Indirect prompt injection"
summary: "Prompt injection delivered through content a model reads, such as a web page, email, document or tool result, rather than typed by the attacker directly."
kind: "problem"
primaryTopic: "security"
topics: ["security", "agentic-ai"]
aliases: []
levels: ["beginner", "intermediate"]
dependsOn: ["prompt-injection"]
relations: [{"type": "part_of", "target": "concept/prompt-injection"}]
depth: "standard"
introducedIn: "indirect-prompt-injection-2023"
editorial: {"status": "draft", "confidence": "high", "volatility": "evolving", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "paper/indirect-prompt-injection-2023"}, {"ref": "owasp-llm-top-10"}]
---
## What is it?

In ordinary [prompt injection](/concepts/prompt-injection/), the attacker types the malicious instructions into the application themselves. In **indirect prompt injection**, the attacker plants them somewhere the model will later read: a web page, a product review, a shared document, a calendar invite, a code comment, or the output of a tool. When an unsuspecting user asks their assistant to read or act on that content, the hidden instructions ride along.

Greshake and colleagues described and demonstrated the attack in early 2023 against real applications that combined language models with web search and other tools.[^greshake]

## Why it is dangerous

- **The victim is the user, not the attacker.** The attacker never needs access to the system, only the ability to publish content it might read.
- **It scales.** One poisoned page can affect every agent that visits it.
- **It can be invisible.** Instructions can be hidden in white text, HTML comments, image alt text, metadata or encoded forms that a person never sees.

## Defences

The same system-level measures that limit any prompt injection apply, with particular emphasis on treating **every** piece of retrieved or tool-produced text as untrusted: give agents the [least privilege](/concepts/least-privilege/) they need, avoid combining private data, untrusted content and outbound communication in one agent, and require [human approval](/concepts/human-in-the-loop/) for consequential actions.

[^greshake]: K. Greshake, S. Abdelnabi, S. Mishra, C. Endres, T. Holz and M. Fritz, "Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection", arXiv:2302.12173 (2023).
