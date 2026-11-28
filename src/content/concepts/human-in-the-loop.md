---
title: "Human in the loop"
summary: "A design in which an automated system pauses for a person to review, approve or correct its decisions at chosen points."
kind: "idea"
primaryTopic: "agentic-ai"
topics: ["agentic-ai", "safety-and-alignment", "security"]
aliases: ["HITL", "Human oversight"]
levels: ["beginner", "intermediate"]
dependsOn: ["ai-agent"]
relations: []
depth: "standard"
editorial: {"status": "draft", "confidence": "medium", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "anthropic-effective-agents-2024"}, {"ref": "owasp-llm-top-10"}]
---
## What is it?

A **human-in-the-loop** system lets automation do most of the work but stops at chosen points so a person can check it. For an [AI agent](/concepts/ai-agent/), those points are usually actions that are hard to undo or that reach outside the system: sending an email, spending money, deleting data, merging code, or changing something in production.

The phrase is older than language models. It comes from control systems and military automation, and is used in machine learning for systems where people label or correct the model's outputs.

## Where to put people

A practical rule is to match oversight to consequences:

- **Reversible and internal** (reading files, running a search, drafting text): let the agent proceed.
- **Irreversible or outward-facing** (sending, publishing, paying, deleting): require explicit approval.
- **Uncertain**: let the agent ask when it is unsure, instead of guessing.

## Limits

Human oversight only works if the human can actually judge what they are shown. Approval prompts that appear too often get approved without being read, a problem known as *approval fatigue* or *automation bias*. Good designs ask rarely, ask clearly, and show exactly what will happen.

It is also not a defence on its own against [prompt injection](/concepts/prompt-injection/): a person approving an action may not see the hidden instruction that caused it. Combine oversight with [least privilege](/concepts/least-privilege/).
