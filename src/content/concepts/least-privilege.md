---
title: "Least privilege"
summary: "The security principle that every component should have only the access it needs to do its job, and no more. For AI agents, it limits the harm a mistaken or hijacked model can do."
kind: "idea"
primaryTopic: "security"
topics: ["security", "agentic-ai"]
aliases: ["Principle of least privilege", "Least authority"]
levels: ["beginner", "intermediate"]
dependsOn: []
relations: []
depth: "standard"
editorial: {"status": "draft", "confidence": "high", "volatility": "timeless", "authors": ["phani"], "created": "2026-11-28"}
sources: [{"ref": "owasp-llm-top-10"}]
---
## What is it?

**Least privilege** is one of the oldest principles in computer security: give each program, user or process the minimum access needed for its task. Jerome Saltzer and Michael Schroeder listed it among their design principles for protecting information in computer systems in 1975.

## For AI agents

The principle matters more for [agents](/concepts/ai-agent/) than for most software, because an agent's behaviour is steered by natural-language text that an attacker may control ([prompt injection](/concepts/prompt-injection/)), and because models make mistakes. Assume the model might do the wrong thing, and limit what the wrong thing could be:

- **Fewer tools.** Offer only the tools the task needs.
- **Narrow scopes.** Read-only where possible; limit file access to one folder; limit network access to the hosts needed.
- **Short-lived credentials** tied to the task, and never secrets placed where the model can read them.
- **Sandboxes** for running code.
- **Approval gates** for anything irreversible.

Ignoring the principle is what OWASP calls [excessive agency](/concepts/excessive-agency/).

## Sources

J. H. Saltzer and M. D. Schroeder, "The Protection of Information in Computer Systems", *Proceedings of the IEEE* 63(9), 1975.
