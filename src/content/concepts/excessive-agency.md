---
title: "Excessive agency"
summary: "The security risk of giving an AI system more tools, permissions or autonomy than its task needs, so that a mistake or attack does more damage."
kind: "problem"
primaryTopic: "security"
topics: ["security", "agentic-ai"]
aliases: []
levels: ["beginner", "intermediate"]
dependsOn: ["ai-agent"]
relations: [{"type": "contrasts_with", "target": "concept/least-privilege"}]
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "stable", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "owasp-llm-top-10"}]
---
## What is it?

**Excessive agency** is the name OWASP uses for a risk in its list of top risks for language-model applications (LLM06 in the 2025 edition).[^owasp] It arises when a system built on a model can do more than it should, in one of three ways:

- **Excessive functionality**: it has tools it doesn't need, such as an email-summarising assistant that can also send and delete mail.
- **Excessive permissions**: its tools have broader access than needed, such as a database connection that can write when the task only needs to read.
- **Excessive autonomy**: it takes consequential actions without anyone checking.

## Why it matters

Language models make mistakes and can be manipulated by [prompt injection](/concepts/prompt-injection/). Excessive agency is what turns those failures into real damage. The fix is not a smarter model but a narrower one: [least privilege](/concepts/least-privilege/), and [human approval](/concepts/human-in-the-loop/) for actions that matter.

[^owasp]: OWASP GenAI Security Project, "Top 10 for LLM Applications", 2025 edition, LLM06: Excessive Agency.
